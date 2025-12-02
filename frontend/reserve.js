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
    const reservationSection = document.getElementById("reservation-section");
    
    const currentMessageEl = document.querySelector('[data-cy="current-message"]');
    const currentPeriodEl = document.querySelector('[data-cy="current-period"]');
    const nextMessageEl = document.querySelector('[data-cy="next-message"]');
    const nextPeriodEl = document.querySelector('[data-cy="next-period"]');

    const coreCoursesHeader = document.querySelector('[data-cy="core-courses-header"]');
    const coreCoursesList = document.getElementById("core-courses-list");
    const reservedTbody = document.getElementById("reserved-tbody"); 
    const offeringsTbody = document.getElementById("offerings-tbody"); 
    const totalReservedCreditsEl = document.querySelector('[data-cy="total-reserved-credits"]');
    const totalLimitCreditsEl = document.querySelector('[data-cy="total-limit-credits"]');

    const dialog = document.querySelector(".ecors-dialog");
    const dialogMsg = document.querySelector(".ecors-dialog-message");
    const dialogButtons = document.querySelector(".dialog-buttons");
    
    let studentId = null;
    let allPlans = [];
    let currentDeclaration = null;
    let periodData = null;

    function formatDate(dateString) {
        if (!dateString) return "";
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
            confirmBtn.onclick = () => { dialog.close(); if(onConfirm) onConfirm(); };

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
            confirmCancelBtn.onclick = () => { dialog.close(); if(onConfirm) onConfirm(); };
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

        } catch (err) { console.error(err); }
    }

    async function loadCourses() {
        try {
            const res = await api(`/students/${studentId}/courses`);
            if (!res.ok) return;

            const data = await res.json();
            
            if (data.period) {
                periodData = data.period;
                renderReservationStatus(data.period);
                totalLimitCreditsEl.textContent = data.period.limit || 22; 
            }

            if (currentDeclaration && currentDeclaration.status === 'DECLARED') {
                reservationSection.style.display = 'block';
                
                renderCoreCourses(data.coreCourses, currentDeclaration.planId);
                renderReservedTable(data.reservations); 
                renderOfferingsTable(data.offerings, data.coreCourses, data.reservations, data.period);                		totalReservedCreditsEl.textContent = data.totalCredits;
            } else {
                reservationSection.style.display = 'none';
            }

        } catch (err) { console.error(err); }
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
            currentMessageEl.textContent = "Reservation is open";
            currentMessageEl.style.color = "#28a745"; 
            currentPeriodEl.textContent = `Period: ${formatDate(period.start)} - ${formatDate(period.end)}`;
            
            nextMessageEl.textContent = "Next reservation period:";
            nextPeriodEl.textContent = "Period: ..."; 
        } else {
            currentMessageEl.textContent = "Reservation is closed";
            currentMessageEl.style.color = "#dc3545"; 
            currentPeriodEl.textContent = ""; 
            
            if (period.start) {
                nextMessageEl.textContent = "Next reservation period:";
                nextPeriodEl.textContent = `Period: ${formatDate(period.start)} - ${formatDate(period.end)}`;
            } else {
                nextMessageEl.textContent = "There are no upcoming active reservation periods.";
                nextPeriodEl.textContent = "";
            }
        }
    }

    function renderCoreCourses(coreCourses, planId) {
        const plan = allPlans.find(p => p.id === planId);
        if (plan) {
            coreCoursesHeader.textContent = `Core Courses for ${plan.nameEng}`;
        }

        coreCoursesList.innerHTML = '';
        if (!coreCourses || coreCourses.length === 0) {
            coreCoursesList.innerHTML = '<p>No core courses found.</p>';
            return;
        }

        coreCourses.forEach(c => {
            const div = document.createElement("div");
            div.setAttribute("data-cy", "core-course");
            div.style.background = "#e9ecef";
            div.style.padding = "5px 10px";
            div.style.borderRadius = "15px";
            div.style.fontSize = "0.9em";
            div.textContent = `${c.courseCode} ${c.courseTitle} (${c.credits} credits)`;
            coreCoursesList.appendChild(div);
        });
    }

    function renderReservedTable(reservations) {
        reservedTbody.innerHTML = '';
        if (reservations.length === 0) {
            reservedTbody.innerHTML = '<tr><td colspan="4" style="padding:15px; text-align:center; color:#888;">No reserved courses.</td></tr>';
            return;
        }

        reservations.forEach(r => {
            const row = document.createElement("tr");
            row.setAttribute("data-cy", "course-reserved"); 
            
            row.innerHTML = `
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight:bold;" data-cy="course-code">${r.courseCode}</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;" data-cy="course-title">${r.courseTitle}</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: center;" data-cy="course-credits">${r.credits} credit${r.credits > 1 ? 's' : ''}</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: center;">
                    <button class="ecors-button-remove" data-id="${r.offeringId}" style="background-color: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Remove</button>
                </td>
            `;
            reservedTbody.appendChild(row);
        });

        document.querySelectorAll('.ecors-button-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const offeringId = e.target.getAttribute('data-id');
                const row = e.target.closest('tr');
                const code = row.querySelector('[data-cy="course-code"]').textContent;
                const title = row.querySelector('[data-cy="course-title"]').textContent;
                
                showDialog(`Are you sure you want to remove ${code} ${title}?`, 'confirm', () => {
                    removeReservation(offeringId);
                });
            });
        });
    }

    function renderOfferingsTable(offerings, coreCourses, reservations, period) {
        offeringsTbody.innerHTML = '';
        if (offerings.length === 0) {
            offeringsTbody.innerHTML = '<tr><td colspan="4" style="padding:15px; text-align:center; color:#888;">No course offerings available.</td></tr>';
            return;
        }

        const coreCodes = new Set(coreCourses.map(c => c.courseCode));

        offerings.forEach(o => {
            const isCore = coreCodes.has(o.courseCode);
            const isReserved = reservations.some(r => r.offeringId === o.offeringId);
            const isClosed = period.status !== 'OPEN';

            const row = document.createElement("tr");
            row.setAttribute("data-cy", "course-offering"); 
            if (isCore) {
                row.style.backgroundColor = "#e6f7ff";
                row.setAttribute("data-core", "true"); 
            }

            let actionArea = '';
            if (isClosed) {
                actionArea = `<span data-cy="message-reserve" style="color: grey; font-style: italic;">Not in reservation period</span>`;
            } else if (isReserved) {
                actionArea = `<button data-cy="button-reserve" class="ecors-button-remove" data-id="${o.offeringId}" style="background-color: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Remove</button>`; 
            } else {
                actionArea = `<button data-cy="button-reserve" class="ecors-button-reserve" data-id="${o.offeringId}" style="background-color: #28a745; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Reserve</button>`;
            }

            let coreTag = isCore ? '<span data-cy="course-core" style="color:#0056b3; font-size:0.8em; margin-left:5px;">(Core)</span>' : '';

            row.innerHTML = `
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight:bold;" data-cy="course-code">${o.courseCode}</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">
                    <span data-cy="course-title">${o.courseTitle}</span> ${coreTag}
                </td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: center;" data-cy="course-credits">${o.credits} credit${o.credits > 1 ? 's' : ''}</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: center;">${actionArea}</td>
            `;
            offeringsTbody.appendChild(row);
        });

        document.querySelectorAll('.ecors-button-reserve').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const offeringId = e.target.getAttribute('data-id');
                reserveCourse(offeringId);
            });
        });
        document.querySelectorAll('.ecors-button-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const offeringId = e.target.getAttribute('data-id');
                const row = e.target.closest('tr');
                const code = row.querySelector('[data-cy="course-code"]').textContent;
                const title = row.querySelector('[data-cy="course-title"]').textContent;
                showDialog(`Are you sure you want to remove ${code} ${title}?`, 'confirm', () => {
                    removeReservation(offeringId);
                });
            });
        });
    }

    async function reserveCourse(offeringId) {
        try {
            const res = await api(`/students/${studentId}/reservations`, {
                method: "POST", body: JSON.stringify({ courseOfferingId: parseInt(offeringId) })
            });
            if (res.status === 409) {
                const err = await res.json();
                if (err.error === 'ALREADY_RESERVED') showDialog("A reservation already exists for this course offering.");
                else if (err.error === 'CREDIT_LIMIT_EXCEEDED') showDialog("Reserving this course would exceed the cumulative credit limit for the current reservation period.");
                else if (err.error === 'COURSE_NOT_OFFERED_IN_PERIOD') showDialog("This course offering is not in the same semester as the current reservation period.");
                else showDialog(err.message || "Conflict error.");
            } else if (res.status === 403) {
                 showDialog("Cannot perform this action because the reservation period is currently closed.");
            } else if (!res.ok) {
                showDialog("Reservation failed.");
            } else {
                await loadData();
            }
        } catch (err) { console.error(err); }
    }

    async function removeReservation(offeringId) {
        try {
            const res = await api(`/students/${studentId}/reservations?offeringId=${offeringId}`, { method: "DELETE" });
            if (res.status === 403) {
                 showDialog("Cannot perform this action because the reservation period is currently closed.");
            } else if (!res.ok) {
                 const err = await res.json();
                 showDialog(err.message || "Remove failed.");
            } else {
                await loadData();
            }
        } catch (err) { console.error(err); }
    }

    async function declarePlan() {
        const planId = dropdown.value;
        if (!planId) return;
        try {
            const res = await api(`/students/${studentId}/declared-plan`, {
                method: "POST", body: JSON.stringify({ planId: parseInt(planId) }),
            });
            if (res.status === 403) {
                 showDialog("Cannot perform this action because the reservation period is currently closed.");
                 await loadData();
                 return;
            }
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
        const planId = dropdown.value;
        if (!planId) return;
        try {
            const res = await api(`/students/${studentId}/declared-plan`, {
                method: "PUT", body: JSON.stringify({ planId: parseInt(planId) }),
            });
            if (res.status === 403) {
                 showDialog("Cannot perform this action because the reservation period is currently closed.");
                 await loadData();
                 return;
            }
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
        const plan = allPlans.find(p => p.id === currentDeclaration.planId);
        const msg = `You have declared ${plan.planCode} - ${plan.nameEng} as your plan on ${formatDate(currentDeclaration.updatedAt)}. Are you sure you want to cancel this declaration?`;

        showDialog(msg, 'confirm-cancel-decl', async () => {
            try {
                const res = await api(`/students/${studentId}/declared-plan`, { method: "DELETE" });
                if (res.status === 403) {
                     showDialog("Cannot perform this action because the reservation period is currently closed.");
                     await loadData();
                     return;
                }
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
        dropdown.value = ""; dropdown.disabled = false;
        declareBtn.style.display = "inline-block"; declareBtn.disabled = true;
        changeBtn.style.display = "none"; cancelBtn.style.display = "none";
    }

    function updateUI_Declared(data) {
        const plan = allPlans.find((p) => p.id === data.planId);
        if (!plan) return;
        statusH2.textContent = `Declaration Status: Declared ${plan.planCode} - ${plan.nameEng} plan on ${formatDate(data.updatedAt)}`;
        declareSection.style.display = "block";
        dropdown.value = plan.id; dropdown.disabled = false;
        declareBtn.style.display = "none";
        changeBtn.style.display = "inline-block"; changeBtn.disabled = true;
        cancelBtn.style.display = "inline-block";
    }

    function updateUI_Cancelled(data) {
        const plan = allPlans.find((p) => p.id === data.planId);
        statusH2.textContent = `Declaration Status: Cancelled ${plan ? plan.planCode + ' - ' + plan.nameEng : 'Unknown'} plan on ${formatDate(data.updatedAt)}`;
        declareSection.style.display = "block";
        reservationSection.style.display = "none";
        dropdown.value = ""; dropdown.disabled = false;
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
            signOutBtn.addEventListener("click", () => { keycloak.logout({ redirectUri: window.location.origin + "/intproj25/sy3/itb-ecors/" }); });
            await loadData();
        } catch (err) { console.error(err); }
    }

    initAuth();
});
