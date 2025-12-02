import Keycloak from "keycloak-js";

document.addEventListener("DOMContentLoaded", () => {
    const API_BASE_URL = "/intproj25/sy3/itb-ecors/api/v1";

    const keycloak = new Keycloak({
        url: "https://bscit.sit.kmutt.ac.th/intproj25/ft/keycloak/",
        realm: "itb-ecors",
        clientId: "itb-ecors-sy3",
    });
    window.keycloak = keycloak;

    const userInfoDiv = document.getElementById("user-info");
    const userFullname = document.querySelector(".ecors-fullname");
    const signOutBtn = document.querySelector(".ecors-button-signout");
    const statusH2 = document.getElementById("declaration-status");
    const declareSection = document.getElementById("declare-section");
    const dropdown = document.getElementById("study-plan-dropdown");
    const declareBtn = document.getElementById("declare-button");
    const changeBtn = document.getElementById("change-button");
    const cancelBtn = document.getElementById("cancel-button");

    const reservationInfoDiv = document.getElementById("reservation-info");
    const reservationStatusTxt = document.getElementById("reservation-status");
    const reservationPeriodDetail = document.getElementById("reservation-period-detail");
    const reservationSection = document.getElementById("reservation-section");
    const totalCreditsTxt = document.getElementById("total-credits");
    const reservedTbody = document.getElementById("reserved-tbody");
    const offeringsTbody = document.getElementById("offerings-tbody");

    const dialog = document.querySelector(".ecors-dialog");
    const dialogMsg = document.querySelector(".ecors-dialog-message");
    const dialogButtons = document.querySelector(".dialog-buttons");
    
    let studentId = null;
    let allPlans = [];
    let currentDeclaration = null;
    let periodData = null;

    function formatDate(dateString) {
        if (!dateString) return "-";
        const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const formatted = new Date(dateString).toLocaleString('en-GB', { 
            year: "numeric", month: "2-digit", day: "2-digit",
            hour: "2-digit", minute: "2-digit", second: "2-digit",
            hour12: false,
        });
        return `${formatted} (${userTimezone})`;
    }

    function showDialog(msg, mode = 'alert', onConfirm = null) {
        dialogMsg.textContent = msg;
        dialogButtons.innerHTML = ''; 

        if (mode === 'confirm') {
            const confirmBtn = document.createElement("button");
            confirmBtn.textContent = "Remove"; 
            confirmBtn.classList.add("ecors-button-cancel"); 
            confirmBtn.style.marginRight = "10px";
            confirmBtn.onclick = () => {
                dialog.close();
                if(onConfirm) onConfirm();
            };

            const cancelActionBtn = document.createElement("button");
            cancelActionBtn.textContent = "Cancel"; 
            cancelActionBtn.classList.add("ecors-button-keep"); 
            cancelActionBtn.onclick = () => dialog.close();

            dialogButtons.appendChild(confirmBtn);
            dialogButtons.appendChild(cancelActionBtn);

        } else if (mode === 'confirm-cancel-decl') {
            const confirmCancelBtn = document.createElement("button");
            confirmCancelBtn.textContent = "Cancel Declaration"; 
            confirmCancelBtn.classList.add("ecors-button-cancel"); 
            confirmCancelBtn.style.marginRight = "10px";
            confirmCancelBtn.onclick = () => {
                dialog.close();
                if(onConfirm) onConfirm();
            };
            const keepBtn = document.createElement("button");
            keepBtn.textContent = "Keep Declaration";
            keepBtn.classList.add("ecors-button-keep"); 
            keepBtn.onclick = () => dialog.close();
            dialogButtons.appendChild(confirmCancelBtn);
            dialogButtons.appendChild(keepBtn);
        } else {            
            const okBtn = document.createElement("button");
            okBtn.textContent = "Ok";
            okBtn.classList.add("ecors-button-dialog"); 
            okBtn.onclick = () => dialog.close();
            dialogButtons.appendChild(okBtn);
        }
        dialog.showModal();
    }

    async function api(url, options = {}) {
        const headers = { "Content-Type": "application/json", Authorization: `Bearer ${keycloak.token}` };
        const res = await fetch(API_BASE_URL + url, { ...options, headers });
        return res;
    }

    async function loadData() {
        try {
            if (allPlans.length === 0) {
                const planRes = await api("/study-plans");
                allPlans = await planRes.json();
                renderDropdown();
            }

            const declareRes = await api(`/students/${studentId}/declared-plan`);
            if (declareRes.status === 404) {
                currentDeclaration = null;
                updateUI_NotDeclared();
            } else if (declareRes.ok) {
                currentDeclaration = await declareRes.json();
                if (currentDeclaration.status === 'CANCELLED') updateUI_Cancelled(currentDeclaration);
                else updateUI_Declared(currentDeclaration);
            }

            await loadCourses();

        } catch (err) {
            console.error(err);
        }
    }

    async function loadCourses() {
        try {
            const res = await api(`/students/${studentId}/courses`);
            if (!res.ok) return; 

            const data = await res.json();
            
            if (data.period) {
                periodData = data.period;
                renderReservationStatus(data.period);
            }

            if (currentDeclaration && currentDeclaration.status === 'DECLARED') {
                reservationSection.style.display = 'block';
                renderReservedTable(data.reservations);
                renderOfferingsTable(data.offerings, data.coreCourses, data.reservations);
                totalCreditsTxt.textContent = `Total Credits Reserved: ${data.totalCredits}`;
            } else {
                reservationSection.style.display = 'none';
            }

        } catch (err) {
            console.error(err);
        }
    }

    function renderDropdown() {
        dropdown.innerHTML = '<option value="">-- Select Major --</option>';
        allPlans.forEach((p) => {
            const opt = document.createElement("option");
            opt.value = p.id;
            opt.classList.add("ecors-plan-row");
            opt.textContent = `${p.planCode} - ${p.nameEng}`;
            dropdown.appendChild(opt);
        });
    }

    function renderReservationStatus(period) {
        reservationInfoDiv.style.display = "block";
        if (period.status === 'OPEN') {
            reservationStatusTxt.textContent = "Reservation Status: Reservation is open";
            reservationStatusTxt.style.color = "green";
            reservationPeriodDetail.textContent = `Period: ${formatDate(period.start)} - ${formatDate(period.end)}`;
        } else {
            reservationStatusTxt.textContent = "Reservation Status: Reservation is closed";
            reservationStatusTxt.style.color = "red";
            if (period.start) {
                reservationPeriodDetail.textContent = `Next reservation period: ${formatDate(period.start)} - ${formatDate(period.end)}`;
            } else {
                reservationPeriodDetail.textContent = "There are no upcoming active reservation periods.";
            }
        }
    }

    function renderReservedTable(reservations) {
        reservedTbody.innerHTML = '';
        if (reservations.length === 0) {
            reservedTbody.innerHTML = '<tr><td colspan="4">No reserved courses for the coming semester.</td></tr>';
            return;
        }

        reservations.forEach(r => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${r.courseCode}</td>
                <td>${r.courseTitle}</td>
                <td>${r.credits}</td>
                <td><button class="ecors-button-remove" data-id="${r.offeringId}" data-code="${r.courseCode}" data-title="${r.courseTitle}">Remove</button></td>
            `;
            reservedTbody.appendChild(row);
        });

        document.querySelectorAll('.ecors-button-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const offeringId = e.target.getAttribute('data-id');
                const courseName = `${e.target.getAttribute('data-code')} ${e.target.getAttribute('data-title')}`;
                
                if (periodData && periodData.status !== 'OPEN') {
                    showDialog("Cannot perform this action because the reservation period is currently closed.");
                    return;
                }

                showDialog(`Are you sure you want to remove ${courseName}?`, 'confirm', () => {
                    removeReservation(offeringId);
                });
            });
        });
    }

    function renderOfferingsTable(offerings, coreCourses, reservations) {
        offeringsTbody.innerHTML = '';
        if (offerings.length === 0) {
            offeringsTbody.innerHTML = '<tr><td colspan="4">No course offerings available.</td></tr>';
            return;
        }

        offerings.forEach(o => {
            const isCore = coreCourses.includes(o.courseCode);
            const isReserved = reservations.some(r => r.offeringId === o.offeringId);
            
            const row = document.createElement("tr");
            if (isCore) row.style.backgroundColor = "#f0f8ff"; 

            let actionBtn = '';
            if (isReserved) {
                actionBtn = `<button disabled style="background-color: grey; cursor: not-allowed; color: white; border:none; padding: 5px 10px; border-radius:4px;">Reserved</button>`;
            } else {
                actionBtn = `<button class="ecors-button-reserve" data-id="${o.offeringId}">Reserve</button>`;
            }

            row.innerHTML = `
                <td>${o.courseCode}</td>
                <td>${o.courseTitle}</td>
                <td>${o.credits}</td>
                <td>${actionBtn}</td>
            `;
            offeringsTbody.appendChild(row);
        });

        document.querySelectorAll('.ecors-button-reserve').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const offeringId = e.target.getAttribute('data-id');
                
                if (periodData && periodData.status !== 'OPEN') {
                    showDialog("Cannot perform this action because the reservation period is currently closed.");
                    return;
                }
                reserveCourse(offeringId);
            });
        });
    }


    async function reserveCourse(offeringId) {
        try {
            const res = await api(`/students/${studentId}/reservations`, {
                method: "POST",
                body: JSON.stringify({ courseOfferingId: parseInt(offeringId) })
            });

            if (res.status === 409) {
                const err = await res.json();
                if (err.error === 'ALREADY_RESERVED') showDialog("A reservation already exists for this course offering.");
                else if (err.error === 'CREDIT_LIMIT_EXCEEDED') showDialog("Reserving this course would exceed the cumulative credit limit for the current reservation period.");
                else if (err.error === 'COURSE_NOT_OFFERED_IN_PERIOD') showDialog("This course offering is not in the same semester as the current reservation period.");
                else showDialog(err.message || "Conflict error.");
            } else if (!res.ok) {
                showDialog("Reservation failed.");
            } else {
                await loadData(); 
            }
        } catch (err) {
            console.error(err);
        }
    }

    async function removeReservation(offeringId) {
        try {
            const res = await api(`/students/${studentId}/reservations?offeringId=${offeringId}`, {
                method: "DELETE"
            });

            if (!res.ok) {
                 const err = await res.json();
                 showDialog(err.message || "Remove failed.");
            } else {
                await loadData();
            }
        } catch (err) {
            console.error(err);
        }
    }

    async function declarePlan() {
        if (periodData && periodData.status !== 'OPEN') {
            showDialog("Cannot perform this action because the reservation period is currently closed.");
            return;
        }

        const planId = dropdown.value;
        if (!planId) return;
        try {
            const res = await api(`/students/${studentId}/declared-plan`, {
                method: "POST",
                body: JSON.stringify({ planId: parseInt(planId) }),
            });
            if (res.status === 409) {
                 showDialog("You may have declared study plan already. Please check again.");
                 await loadData();
                 return;
            }
            if (!res.ok) throw new Error("Declaration failed");
            await loadData();
        } catch (err) { console.error(err); showDialog("Problem declaring plan."); }
    }

    async function changePlan() {
        if (periodData && periodData.status !== 'OPEN') {
            showDialog("Cannot perform this action because the reservation period is currently closed.");
            return;
        }

        const planId = dropdown.value;
        if (!planId) return;
        try {
            const res = await api(`/students/${studentId}/declared-plan`, {
                method: "PUT",
                body: JSON.stringify({ planId: parseInt(planId) }),
            });
            if (res.status === 404 || res.status === 409) {
                const err = await res.json();
                showDialog(err.message);
                await loadData();
                return;
            }
            if (!res.ok) throw new Error("Change failed");
            showDialog("Declaration updated.");
            await loadData();
        } catch (err) { console.error(err); showDialog("Problem changing plan."); }
    }

    function confirmCancelDeclaration() {
        if (!currentDeclaration) return;
        
        if (periodData && periodData.status !== 'OPEN') {
             showDialog("Cannot perform this action because the reservation period is currently closed.");
             return;
        }

        const plan = allPlans.find(p => p.id === currentDeclaration.planId);
        const msg = `You have declared ${plan.planCode} - ${plan.nameEng} as your plan on ${formatDate(currentDeclaration.updatedAt)}. Are you sure you want to cancel this declaration?`;

        showDialog(msg, 'confirm-cancel-decl', async () => {
            try {
                const res = await api(`/students/${studentId}/declared-plan`, { method: "DELETE" });
                if (res.status === 404 || res.status === 409) {
                    const err = await res.json();
                    showDialog(err.message);
                } else if (res.status === 200 || res.status === 204) {
                    showDialog("Declaration cancelled.");
                } else {
                    throw new Error("Cancel failed");
                }
                await loadData();
            } catch (err) { console.error(err); showDialog("Problem cancelling plan."); }
        });
    }

    function updateUI_NotDeclared(msg = "Declaration Status: Not Declared") {
        statusH2.textContent = msg;
        declareSection.style.display = "block";
        reservationSection.style.display = "none";
        dropdown.value = "";
        dropdown.disabled = false;
        declareBtn.style.display = "inline-block"; declareBtn.disabled = true;
        changeBtn.style.display = "none"; cancelBtn.style.display = "none";
    }

    function updateUI_Declared(data) {
        const plan = allPlans.find((p) => p.id === data.planId);
        if (!plan) return;
        statusH2.textContent = `Declaration Status: Declared ${plan.planCode} - ${plan.nameEng} plan on ${formatDate(data.updatedAt)}`;
        declareSection.style.display = "block";
        dropdown.value = plan.id;
        dropdown.disabled = false;
        declareBtn.style.display = "none";
        changeBtn.style.display = "inline-block"; changeBtn.disabled = true;
        cancelBtn.style.display = "inline-block";
    }

    function updateUI_Cancelled(data) {
        const plan = allPlans.find((p) => p.id === data.planId);
        statusH2.textContent = `Declaration Status: Cancelled ${plan ? plan.planCode + ' - ' + plan.nameEng : 'Unknown'} plan on ${formatDate(data.updatedAt)}`;
        declareSection.style.display = "block";
        reservationSection.style.display = "none";
        dropdown.value = "";
        dropdown.disabled = false;
        declareBtn.style.display = "inline-block"; declareBtn.disabled = true;
        changeBtn.style.display = "none"; cancelBtn.style.display = "none";
    }

    dropdown.addEventListener("change", () => {
        const val = dropdown.value;
        if (!currentDeclaration || currentDeclaration.status === 'CANCELLED') {
             declareBtn.disabled = !val;
        } else {
             changeBtn.disabled = (!val || parseInt(val) === currentDeclaration.planId);
        }
    });

    declareBtn.addEventListener("click", declarePlan);
    changeBtn.addEventListener("click", changePlan);
    cancelBtn.addEventListener("click", confirmCancelDeclaration);

    async function initAuth() {
        try {
            const auth = await keycloak.init({ onLoad: "login-required", checkLoginIframe: false });
            if (!auth) return;
            studentId = keycloak.tokenParsed.preferred_username;
            userFullname.textContent = `Welcome, ${keycloak.tokenParsed.name}`;
            userInfoDiv.style.display = "flex";
            signOutBtn.addEventListener("click", () => {
                keycloak.logout({ redirectUri: window.location.origin + "/intproj25/sy3/itb-ecors/" });
            });
            await loadData();
        } catch (err) { console.error(err); }
    }

    initAuth();
});