
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model declared_plans
 * 
 */
export type declared_plans = $Result.DefaultSelection<Prisma.$declared_plansPayload>
/**
 * Model study_plans
 * 
 */
export type study_plans = $Result.DefaultSelection<Prisma.$study_plansPayload>
/**
 * Model course_offerings
 * 
 */
export type course_offerings = $Result.DefaultSelection<Prisma.$course_offeringsPayload>
/**
 * Model course_reservations
 * 
 */
export type course_reservations = $Result.DefaultSelection<Prisma.$course_reservationsPayload>
/**
 * Model courses
 * 
 */
export type courses = $Result.DefaultSelection<Prisma.$coursesPayload>
/**
 * Model plan_core_courses
 * 
 */
export type plan_core_courses = $Result.DefaultSelection<Prisma.$plan_core_coursesPayload>
/**
 * Model reservation_periods
 * 
 */
export type reservation_periods = $Result.DefaultSelection<Prisma.$reservation_periodsPayload>
/**
 * Model semesters
 * 
 */
export type semesters = $Result.DefaultSelection<Prisma.$semestersPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const declared_plans_status: {
  DECLARED: 'DECLARED',
  CANCELLED: 'CANCELLED'
};

export type declared_plans_status = (typeof declared_plans_status)[keyof typeof declared_plans_status]

}

export type declared_plans_status = $Enums.declared_plans_status

export const declared_plans_status: typeof $Enums.declared_plans_status

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Declared_plans
 * const declared_plans = await prisma.declared_plans.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Declared_plans
   * const declared_plans = await prisma.declared_plans.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.declared_plans`: Exposes CRUD operations for the **declared_plans** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Declared_plans
    * const declared_plans = await prisma.declared_plans.findMany()
    * ```
    */
  get declared_plans(): Prisma.declared_plansDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.study_plans`: Exposes CRUD operations for the **study_plans** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Study_plans
    * const study_plans = await prisma.study_plans.findMany()
    * ```
    */
  get study_plans(): Prisma.study_plansDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.course_offerings`: Exposes CRUD operations for the **course_offerings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Course_offerings
    * const course_offerings = await prisma.course_offerings.findMany()
    * ```
    */
  get course_offerings(): Prisma.course_offeringsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.course_reservations`: Exposes CRUD operations for the **course_reservations** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Course_reservations
    * const course_reservations = await prisma.course_reservations.findMany()
    * ```
    */
  get course_reservations(): Prisma.course_reservationsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.courses`: Exposes CRUD operations for the **courses** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Courses
    * const courses = await prisma.courses.findMany()
    * ```
    */
  get courses(): Prisma.coursesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.plan_core_courses`: Exposes CRUD operations for the **plan_core_courses** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Plan_core_courses
    * const plan_core_courses = await prisma.plan_core_courses.findMany()
    * ```
    */
  get plan_core_courses(): Prisma.plan_core_coursesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.reservation_periods`: Exposes CRUD operations for the **reservation_periods** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reservation_periods
    * const reservation_periods = await prisma.reservation_periods.findMany()
    * ```
    */
  get reservation_periods(): Prisma.reservation_periodsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.semesters`: Exposes CRUD operations for the **semesters** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Semesters
    * const semesters = await prisma.semesters.findMany()
    * ```
    */
  get semesters(): Prisma.semestersDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.0
   * Query Engine version: 2ba551f319ab1df4bc874a89965d8b3641056773
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    declared_plans: 'declared_plans',
    study_plans: 'study_plans',
    course_offerings: 'course_offerings',
    course_reservations: 'course_reservations',
    courses: 'courses',
    plan_core_courses: 'plan_core_courses',
    reservation_periods: 'reservation_periods',
    semesters: 'semesters'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "declared_plans" | "study_plans" | "course_offerings" | "course_reservations" | "courses" | "plan_core_courses" | "reservation_periods" | "semesters"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      declared_plans: {
        payload: Prisma.$declared_plansPayload<ExtArgs>
        fields: Prisma.declared_plansFieldRefs
        operations: {
          findUnique: {
            args: Prisma.declared_plansFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$declared_plansPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.declared_plansFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$declared_plansPayload>
          }
          findFirst: {
            args: Prisma.declared_plansFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$declared_plansPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.declared_plansFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$declared_plansPayload>
          }
          findMany: {
            args: Prisma.declared_plansFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$declared_plansPayload>[]
          }
          create: {
            args: Prisma.declared_plansCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$declared_plansPayload>
          }
          createMany: {
            args: Prisma.declared_plansCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.declared_plansDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$declared_plansPayload>
          }
          update: {
            args: Prisma.declared_plansUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$declared_plansPayload>
          }
          deleteMany: {
            args: Prisma.declared_plansDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.declared_plansUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.declared_plansUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$declared_plansPayload>
          }
          aggregate: {
            args: Prisma.Declared_plansAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDeclared_plans>
          }
          groupBy: {
            args: Prisma.declared_plansGroupByArgs<ExtArgs>
            result: $Utils.Optional<Declared_plansGroupByOutputType>[]
          }
          count: {
            args: Prisma.declared_plansCountArgs<ExtArgs>
            result: $Utils.Optional<Declared_plansCountAggregateOutputType> | number
          }
        }
      }
      study_plans: {
        payload: Prisma.$study_plansPayload<ExtArgs>
        fields: Prisma.study_plansFieldRefs
        operations: {
          findUnique: {
            args: Prisma.study_plansFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$study_plansPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.study_plansFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$study_plansPayload>
          }
          findFirst: {
            args: Prisma.study_plansFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$study_plansPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.study_plansFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$study_plansPayload>
          }
          findMany: {
            args: Prisma.study_plansFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$study_plansPayload>[]
          }
          create: {
            args: Prisma.study_plansCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$study_plansPayload>
          }
          createMany: {
            args: Prisma.study_plansCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.study_plansDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$study_plansPayload>
          }
          update: {
            args: Prisma.study_plansUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$study_plansPayload>
          }
          deleteMany: {
            args: Prisma.study_plansDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.study_plansUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.study_plansUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$study_plansPayload>
          }
          aggregate: {
            args: Prisma.Study_plansAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudy_plans>
          }
          groupBy: {
            args: Prisma.study_plansGroupByArgs<ExtArgs>
            result: $Utils.Optional<Study_plansGroupByOutputType>[]
          }
          count: {
            args: Prisma.study_plansCountArgs<ExtArgs>
            result: $Utils.Optional<Study_plansCountAggregateOutputType> | number
          }
        }
      }
      course_offerings: {
        payload: Prisma.$course_offeringsPayload<ExtArgs>
        fields: Prisma.course_offeringsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.course_offeringsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_offeringsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.course_offeringsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_offeringsPayload>
          }
          findFirst: {
            args: Prisma.course_offeringsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_offeringsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.course_offeringsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_offeringsPayload>
          }
          findMany: {
            args: Prisma.course_offeringsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_offeringsPayload>[]
          }
          create: {
            args: Prisma.course_offeringsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_offeringsPayload>
          }
          createMany: {
            args: Prisma.course_offeringsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.course_offeringsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_offeringsPayload>
          }
          update: {
            args: Prisma.course_offeringsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_offeringsPayload>
          }
          deleteMany: {
            args: Prisma.course_offeringsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.course_offeringsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.course_offeringsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_offeringsPayload>
          }
          aggregate: {
            args: Prisma.Course_offeringsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCourse_offerings>
          }
          groupBy: {
            args: Prisma.course_offeringsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Course_offeringsGroupByOutputType>[]
          }
          count: {
            args: Prisma.course_offeringsCountArgs<ExtArgs>
            result: $Utils.Optional<Course_offeringsCountAggregateOutputType> | number
          }
        }
      }
      course_reservations: {
        payload: Prisma.$course_reservationsPayload<ExtArgs>
        fields: Prisma.course_reservationsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.course_reservationsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_reservationsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.course_reservationsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_reservationsPayload>
          }
          findFirst: {
            args: Prisma.course_reservationsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_reservationsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.course_reservationsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_reservationsPayload>
          }
          findMany: {
            args: Prisma.course_reservationsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_reservationsPayload>[]
          }
          create: {
            args: Prisma.course_reservationsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_reservationsPayload>
          }
          createMany: {
            args: Prisma.course_reservationsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.course_reservationsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_reservationsPayload>
          }
          update: {
            args: Prisma.course_reservationsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_reservationsPayload>
          }
          deleteMany: {
            args: Prisma.course_reservationsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.course_reservationsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.course_reservationsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$course_reservationsPayload>
          }
          aggregate: {
            args: Prisma.Course_reservationsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCourse_reservations>
          }
          groupBy: {
            args: Prisma.course_reservationsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Course_reservationsGroupByOutputType>[]
          }
          count: {
            args: Prisma.course_reservationsCountArgs<ExtArgs>
            result: $Utils.Optional<Course_reservationsCountAggregateOutputType> | number
          }
        }
      }
      courses: {
        payload: Prisma.$coursesPayload<ExtArgs>
        fields: Prisma.coursesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.coursesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$coursesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.coursesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$coursesPayload>
          }
          findFirst: {
            args: Prisma.coursesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$coursesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.coursesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$coursesPayload>
          }
          findMany: {
            args: Prisma.coursesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$coursesPayload>[]
          }
          create: {
            args: Prisma.coursesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$coursesPayload>
          }
          createMany: {
            args: Prisma.coursesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.coursesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$coursesPayload>
          }
          update: {
            args: Prisma.coursesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$coursesPayload>
          }
          deleteMany: {
            args: Prisma.coursesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.coursesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.coursesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$coursesPayload>
          }
          aggregate: {
            args: Prisma.CoursesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCourses>
          }
          groupBy: {
            args: Prisma.coursesGroupByArgs<ExtArgs>
            result: $Utils.Optional<CoursesGroupByOutputType>[]
          }
          count: {
            args: Prisma.coursesCountArgs<ExtArgs>
            result: $Utils.Optional<CoursesCountAggregateOutputType> | number
          }
        }
      }
      plan_core_courses: {
        payload: Prisma.$plan_core_coursesPayload<ExtArgs>
        fields: Prisma.plan_core_coursesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.plan_core_coursesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$plan_core_coursesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.plan_core_coursesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$plan_core_coursesPayload>
          }
          findFirst: {
            args: Prisma.plan_core_coursesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$plan_core_coursesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.plan_core_coursesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$plan_core_coursesPayload>
          }
          findMany: {
            args: Prisma.plan_core_coursesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$plan_core_coursesPayload>[]
          }
          create: {
            args: Prisma.plan_core_coursesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$plan_core_coursesPayload>
          }
          createMany: {
            args: Prisma.plan_core_coursesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.plan_core_coursesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$plan_core_coursesPayload>
          }
          update: {
            args: Prisma.plan_core_coursesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$plan_core_coursesPayload>
          }
          deleteMany: {
            args: Prisma.plan_core_coursesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.plan_core_coursesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.plan_core_coursesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$plan_core_coursesPayload>
          }
          aggregate: {
            args: Prisma.Plan_core_coursesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlan_core_courses>
          }
          groupBy: {
            args: Prisma.plan_core_coursesGroupByArgs<ExtArgs>
            result: $Utils.Optional<Plan_core_coursesGroupByOutputType>[]
          }
          count: {
            args: Prisma.plan_core_coursesCountArgs<ExtArgs>
            result: $Utils.Optional<Plan_core_coursesCountAggregateOutputType> | number
          }
        }
      }
      reservation_periods: {
        payload: Prisma.$reservation_periodsPayload<ExtArgs>
        fields: Prisma.reservation_periodsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.reservation_periodsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reservation_periodsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.reservation_periodsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reservation_periodsPayload>
          }
          findFirst: {
            args: Prisma.reservation_periodsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reservation_periodsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.reservation_periodsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reservation_periodsPayload>
          }
          findMany: {
            args: Prisma.reservation_periodsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reservation_periodsPayload>[]
          }
          create: {
            args: Prisma.reservation_periodsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reservation_periodsPayload>
          }
          createMany: {
            args: Prisma.reservation_periodsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.reservation_periodsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reservation_periodsPayload>
          }
          update: {
            args: Prisma.reservation_periodsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reservation_periodsPayload>
          }
          deleteMany: {
            args: Prisma.reservation_periodsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.reservation_periodsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.reservation_periodsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reservation_periodsPayload>
          }
          aggregate: {
            args: Prisma.Reservation_periodsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReservation_periods>
          }
          groupBy: {
            args: Prisma.reservation_periodsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Reservation_periodsGroupByOutputType>[]
          }
          count: {
            args: Prisma.reservation_periodsCountArgs<ExtArgs>
            result: $Utils.Optional<Reservation_periodsCountAggregateOutputType> | number
          }
        }
      }
      semesters: {
        payload: Prisma.$semestersPayload<ExtArgs>
        fields: Prisma.semestersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.semestersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$semestersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.semestersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$semestersPayload>
          }
          findFirst: {
            args: Prisma.semestersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$semestersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.semestersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$semestersPayload>
          }
          findMany: {
            args: Prisma.semestersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$semestersPayload>[]
          }
          create: {
            args: Prisma.semestersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$semestersPayload>
          }
          createMany: {
            args: Prisma.semestersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.semestersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$semestersPayload>
          }
          update: {
            args: Prisma.semestersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$semestersPayload>
          }
          deleteMany: {
            args: Prisma.semestersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.semestersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.semestersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$semestersPayload>
          }
          aggregate: {
            args: Prisma.SemestersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSemesters>
          }
          groupBy: {
            args: Prisma.semestersGroupByArgs<ExtArgs>
            result: $Utils.Optional<SemestersGroupByOutputType>[]
          }
          count: {
            args: Prisma.semestersCountArgs<ExtArgs>
            result: $Utils.Optional<SemestersCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    declared_plans?: declared_plansOmit
    study_plans?: study_plansOmit
    course_offerings?: course_offeringsOmit
    course_reservations?: course_reservationsOmit
    courses?: coursesOmit
    plan_core_courses?: plan_core_coursesOmit
    reservation_periods?: reservation_periodsOmit
    semesters?: semestersOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type Declared_plansCountOutputType
   */

  export type Declared_plansCountOutputType = {
    course_reservations: number
  }

  export type Declared_plansCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    course_reservations?: boolean | Declared_plansCountOutputTypeCountCourse_reservationsArgs
  }

  // Custom InputTypes
  /**
   * Declared_plansCountOutputType without action
   */
  export type Declared_plansCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Declared_plansCountOutputType
     */
    select?: Declared_plansCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Declared_plansCountOutputType without action
   */
  export type Declared_plansCountOutputTypeCountCourse_reservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: course_reservationsWhereInput
  }


  /**
   * Count Type Study_plansCountOutputType
   */

  export type Study_plansCountOutputType = {
    declared_plans: number
    plan_core_courses: number
  }

  export type Study_plansCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    declared_plans?: boolean | Study_plansCountOutputTypeCountDeclared_plansArgs
    plan_core_courses?: boolean | Study_plansCountOutputTypeCountPlan_core_coursesArgs
  }

  // Custom InputTypes
  /**
   * Study_plansCountOutputType without action
   */
  export type Study_plansCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Study_plansCountOutputType
     */
    select?: Study_plansCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Study_plansCountOutputType without action
   */
  export type Study_plansCountOutputTypeCountDeclared_plansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: declared_plansWhereInput
  }

  /**
   * Study_plansCountOutputType without action
   */
  export type Study_plansCountOutputTypeCountPlan_core_coursesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: plan_core_coursesWhereInput
  }


  /**
   * Count Type Course_offeringsCountOutputType
   */

  export type Course_offeringsCountOutputType = {
    course_reservations: number
  }

  export type Course_offeringsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    course_reservations?: boolean | Course_offeringsCountOutputTypeCountCourse_reservationsArgs
  }

  // Custom InputTypes
  /**
   * Course_offeringsCountOutputType without action
   */
  export type Course_offeringsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Course_offeringsCountOutputType
     */
    select?: Course_offeringsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Course_offeringsCountOutputType without action
   */
  export type Course_offeringsCountOutputTypeCountCourse_reservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: course_reservationsWhereInput
  }


  /**
   * Count Type CoursesCountOutputType
   */

  export type CoursesCountOutputType = {
    course_offerings: number
    plan_core_courses: number
  }

  export type CoursesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    course_offerings?: boolean | CoursesCountOutputTypeCountCourse_offeringsArgs
    plan_core_courses?: boolean | CoursesCountOutputTypeCountPlan_core_coursesArgs
  }

  // Custom InputTypes
  /**
   * CoursesCountOutputType without action
   */
  export type CoursesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CoursesCountOutputType
     */
    select?: CoursesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CoursesCountOutputType without action
   */
  export type CoursesCountOutputTypeCountCourse_offeringsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: course_offeringsWhereInput
  }

  /**
   * CoursesCountOutputType without action
   */
  export type CoursesCountOutputTypeCountPlan_core_coursesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: plan_core_coursesWhereInput
  }


  /**
   * Count Type SemestersCountOutputType
   */

  export type SemestersCountOutputType = {
    course_offerings: number
    reservation_periods: number
  }

  export type SemestersCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    course_offerings?: boolean | SemestersCountOutputTypeCountCourse_offeringsArgs
    reservation_periods?: boolean | SemestersCountOutputTypeCountReservation_periodsArgs
  }

  // Custom InputTypes
  /**
   * SemestersCountOutputType without action
   */
  export type SemestersCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SemestersCountOutputType
     */
    select?: SemestersCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SemestersCountOutputType without action
   */
  export type SemestersCountOutputTypeCountCourse_offeringsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: course_offeringsWhereInput
  }

  /**
   * SemestersCountOutputType without action
   */
  export type SemestersCountOutputTypeCountReservation_periodsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: reservation_periodsWhereInput
  }


  /**
   * Models
   */

  /**
   * Model declared_plans
   */

  export type AggregateDeclared_plans = {
    _count: Declared_plansCountAggregateOutputType | null
    _avg: Declared_plansAvgAggregateOutputType | null
    _sum: Declared_plansSumAggregateOutputType | null
    _min: Declared_plansMinAggregateOutputType | null
    _max: Declared_plansMaxAggregateOutputType | null
  }

  export type Declared_plansAvgAggregateOutputType = {
    plan_id: number | null
  }

  export type Declared_plansSumAggregateOutputType = {
    plan_id: number | null
  }

  export type Declared_plansMinAggregateOutputType = {
    student_id: string | null
    plan_id: number | null
    status: $Enums.declared_plans_status | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type Declared_plansMaxAggregateOutputType = {
    student_id: string | null
    plan_id: number | null
    status: $Enums.declared_plans_status | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type Declared_plansCountAggregateOutputType = {
    student_id: number
    plan_id: number
    status: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type Declared_plansAvgAggregateInputType = {
    plan_id?: true
  }

  export type Declared_plansSumAggregateInputType = {
    plan_id?: true
  }

  export type Declared_plansMinAggregateInputType = {
    student_id?: true
    plan_id?: true
    status?: true
    created_at?: true
    updated_at?: true
  }

  export type Declared_plansMaxAggregateInputType = {
    student_id?: true
    plan_id?: true
    status?: true
    created_at?: true
    updated_at?: true
  }

  export type Declared_plansCountAggregateInputType = {
    student_id?: true
    plan_id?: true
    status?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type Declared_plansAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which declared_plans to aggregate.
     */
    where?: declared_plansWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of declared_plans to fetch.
     */
    orderBy?: declared_plansOrderByWithRelationInput | declared_plansOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: declared_plansWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` declared_plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` declared_plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned declared_plans
    **/
    _count?: true | Declared_plansCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Declared_plansAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Declared_plansSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Declared_plansMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Declared_plansMaxAggregateInputType
  }

  export type GetDeclared_plansAggregateType<T extends Declared_plansAggregateArgs> = {
        [P in keyof T & keyof AggregateDeclared_plans]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDeclared_plans[P]>
      : GetScalarType<T[P], AggregateDeclared_plans[P]>
  }




  export type declared_plansGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: declared_plansWhereInput
    orderBy?: declared_plansOrderByWithAggregationInput | declared_plansOrderByWithAggregationInput[]
    by: Declared_plansScalarFieldEnum[] | Declared_plansScalarFieldEnum
    having?: declared_plansScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Declared_plansCountAggregateInputType | true
    _avg?: Declared_plansAvgAggregateInputType
    _sum?: Declared_plansSumAggregateInputType
    _min?: Declared_plansMinAggregateInputType
    _max?: Declared_plansMaxAggregateInputType
  }

  export type Declared_plansGroupByOutputType = {
    student_id: string
    plan_id: number | null
    status: $Enums.declared_plans_status
    created_at: Date
    updated_at: Date
    _count: Declared_plansCountAggregateOutputType | null
    _avg: Declared_plansAvgAggregateOutputType | null
    _sum: Declared_plansSumAggregateOutputType | null
    _min: Declared_plansMinAggregateOutputType | null
    _max: Declared_plansMaxAggregateOutputType | null
  }

  type GetDeclared_plansGroupByPayload<T extends declared_plansGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Declared_plansGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Declared_plansGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Declared_plansGroupByOutputType[P]>
            : GetScalarType<T[P], Declared_plansGroupByOutputType[P]>
        }
      >
    >


  export type declared_plansSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    student_id?: boolean
    plan_id?: boolean
    status?: boolean
    created_at?: boolean
    updated_at?: boolean
    course_reservations?: boolean | declared_plans$course_reservationsArgs<ExtArgs>
    study_plans?: boolean | declared_plans$study_plansArgs<ExtArgs>
    _count?: boolean | Declared_plansCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["declared_plans"]>



  export type declared_plansSelectScalar = {
    student_id?: boolean
    plan_id?: boolean
    status?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type declared_plansOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"student_id" | "plan_id" | "status" | "created_at" | "updated_at", ExtArgs["result"]["declared_plans"]>
  export type declared_plansInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    course_reservations?: boolean | declared_plans$course_reservationsArgs<ExtArgs>
    study_plans?: boolean | declared_plans$study_plansArgs<ExtArgs>
    _count?: boolean | Declared_plansCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $declared_plansPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "declared_plans"
    objects: {
      course_reservations: Prisma.$course_reservationsPayload<ExtArgs>[]
      study_plans: Prisma.$study_plansPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      student_id: string
      plan_id: number | null
      status: $Enums.declared_plans_status
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["declared_plans"]>
    composites: {}
  }

  type declared_plansGetPayload<S extends boolean | null | undefined | declared_plansDefaultArgs> = $Result.GetResult<Prisma.$declared_plansPayload, S>

  type declared_plansCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<declared_plansFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Declared_plansCountAggregateInputType | true
    }

  export interface declared_plansDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['declared_plans'], meta: { name: 'declared_plans' } }
    /**
     * Find zero or one Declared_plans that matches the filter.
     * @param {declared_plansFindUniqueArgs} args - Arguments to find a Declared_plans
     * @example
     * // Get one Declared_plans
     * const declared_plans = await prisma.declared_plans.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends declared_plansFindUniqueArgs>(args: SelectSubset<T, declared_plansFindUniqueArgs<ExtArgs>>): Prisma__declared_plansClient<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Declared_plans that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {declared_plansFindUniqueOrThrowArgs} args - Arguments to find a Declared_plans
     * @example
     * // Get one Declared_plans
     * const declared_plans = await prisma.declared_plans.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends declared_plansFindUniqueOrThrowArgs>(args: SelectSubset<T, declared_plansFindUniqueOrThrowArgs<ExtArgs>>): Prisma__declared_plansClient<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Declared_plans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {declared_plansFindFirstArgs} args - Arguments to find a Declared_plans
     * @example
     * // Get one Declared_plans
     * const declared_plans = await prisma.declared_plans.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends declared_plansFindFirstArgs>(args?: SelectSubset<T, declared_plansFindFirstArgs<ExtArgs>>): Prisma__declared_plansClient<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Declared_plans that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {declared_plansFindFirstOrThrowArgs} args - Arguments to find a Declared_plans
     * @example
     * // Get one Declared_plans
     * const declared_plans = await prisma.declared_plans.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends declared_plansFindFirstOrThrowArgs>(args?: SelectSubset<T, declared_plansFindFirstOrThrowArgs<ExtArgs>>): Prisma__declared_plansClient<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Declared_plans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {declared_plansFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Declared_plans
     * const declared_plans = await prisma.declared_plans.findMany()
     * 
     * // Get first 10 Declared_plans
     * const declared_plans = await prisma.declared_plans.findMany({ take: 10 })
     * 
     * // Only select the `student_id`
     * const declared_plansWithStudent_idOnly = await prisma.declared_plans.findMany({ select: { student_id: true } })
     * 
     */
    findMany<T extends declared_plansFindManyArgs>(args?: SelectSubset<T, declared_plansFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Declared_plans.
     * @param {declared_plansCreateArgs} args - Arguments to create a Declared_plans.
     * @example
     * // Create one Declared_plans
     * const Declared_plans = await prisma.declared_plans.create({
     *   data: {
     *     // ... data to create a Declared_plans
     *   }
     * })
     * 
     */
    create<T extends declared_plansCreateArgs>(args: SelectSubset<T, declared_plansCreateArgs<ExtArgs>>): Prisma__declared_plansClient<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Declared_plans.
     * @param {declared_plansCreateManyArgs} args - Arguments to create many Declared_plans.
     * @example
     * // Create many Declared_plans
     * const declared_plans = await prisma.declared_plans.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends declared_plansCreateManyArgs>(args?: SelectSubset<T, declared_plansCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Declared_plans.
     * @param {declared_plansDeleteArgs} args - Arguments to delete one Declared_plans.
     * @example
     * // Delete one Declared_plans
     * const Declared_plans = await prisma.declared_plans.delete({
     *   where: {
     *     // ... filter to delete one Declared_plans
     *   }
     * })
     * 
     */
    delete<T extends declared_plansDeleteArgs>(args: SelectSubset<T, declared_plansDeleteArgs<ExtArgs>>): Prisma__declared_plansClient<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Declared_plans.
     * @param {declared_plansUpdateArgs} args - Arguments to update one Declared_plans.
     * @example
     * // Update one Declared_plans
     * const declared_plans = await prisma.declared_plans.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends declared_plansUpdateArgs>(args: SelectSubset<T, declared_plansUpdateArgs<ExtArgs>>): Prisma__declared_plansClient<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Declared_plans.
     * @param {declared_plansDeleteManyArgs} args - Arguments to filter Declared_plans to delete.
     * @example
     * // Delete a few Declared_plans
     * const { count } = await prisma.declared_plans.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends declared_plansDeleteManyArgs>(args?: SelectSubset<T, declared_plansDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Declared_plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {declared_plansUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Declared_plans
     * const declared_plans = await prisma.declared_plans.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends declared_plansUpdateManyArgs>(args: SelectSubset<T, declared_plansUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Declared_plans.
     * @param {declared_plansUpsertArgs} args - Arguments to update or create a Declared_plans.
     * @example
     * // Update or create a Declared_plans
     * const declared_plans = await prisma.declared_plans.upsert({
     *   create: {
     *     // ... data to create a Declared_plans
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Declared_plans we want to update
     *   }
     * })
     */
    upsert<T extends declared_plansUpsertArgs>(args: SelectSubset<T, declared_plansUpsertArgs<ExtArgs>>): Prisma__declared_plansClient<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Declared_plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {declared_plansCountArgs} args - Arguments to filter Declared_plans to count.
     * @example
     * // Count the number of Declared_plans
     * const count = await prisma.declared_plans.count({
     *   where: {
     *     // ... the filter for the Declared_plans we want to count
     *   }
     * })
    **/
    count<T extends declared_plansCountArgs>(
      args?: Subset<T, declared_plansCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Declared_plansCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Declared_plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Declared_plansAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Declared_plansAggregateArgs>(args: Subset<T, Declared_plansAggregateArgs>): Prisma.PrismaPromise<GetDeclared_plansAggregateType<T>>

    /**
     * Group by Declared_plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {declared_plansGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends declared_plansGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: declared_plansGroupByArgs['orderBy'] }
        : { orderBy?: declared_plansGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, declared_plansGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDeclared_plansGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the declared_plans model
   */
  readonly fields: declared_plansFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for declared_plans.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__declared_plansClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    course_reservations<T extends declared_plans$course_reservationsArgs<ExtArgs> = {}>(args?: Subset<T, declared_plans$course_reservationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    study_plans<T extends declared_plans$study_plansArgs<ExtArgs> = {}>(args?: Subset<T, declared_plans$study_plansArgs<ExtArgs>>): Prisma__study_plansClient<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the declared_plans model
   */
  interface declared_plansFieldRefs {
    readonly student_id: FieldRef<"declared_plans", 'String'>
    readonly plan_id: FieldRef<"declared_plans", 'Int'>
    readonly status: FieldRef<"declared_plans", 'declared_plans_status'>
    readonly created_at: FieldRef<"declared_plans", 'DateTime'>
    readonly updated_at: FieldRef<"declared_plans", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * declared_plans findUnique
   */
  export type declared_plansFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
    /**
     * Filter, which declared_plans to fetch.
     */
    where: declared_plansWhereUniqueInput
  }

  /**
   * declared_plans findUniqueOrThrow
   */
  export type declared_plansFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
    /**
     * Filter, which declared_plans to fetch.
     */
    where: declared_plansWhereUniqueInput
  }

  /**
   * declared_plans findFirst
   */
  export type declared_plansFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
    /**
     * Filter, which declared_plans to fetch.
     */
    where?: declared_plansWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of declared_plans to fetch.
     */
    orderBy?: declared_plansOrderByWithRelationInput | declared_plansOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for declared_plans.
     */
    cursor?: declared_plansWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` declared_plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` declared_plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of declared_plans.
     */
    distinct?: Declared_plansScalarFieldEnum | Declared_plansScalarFieldEnum[]
  }

  /**
   * declared_plans findFirstOrThrow
   */
  export type declared_plansFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
    /**
     * Filter, which declared_plans to fetch.
     */
    where?: declared_plansWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of declared_plans to fetch.
     */
    orderBy?: declared_plansOrderByWithRelationInput | declared_plansOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for declared_plans.
     */
    cursor?: declared_plansWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` declared_plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` declared_plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of declared_plans.
     */
    distinct?: Declared_plansScalarFieldEnum | Declared_plansScalarFieldEnum[]
  }

  /**
   * declared_plans findMany
   */
  export type declared_plansFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
    /**
     * Filter, which declared_plans to fetch.
     */
    where?: declared_plansWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of declared_plans to fetch.
     */
    orderBy?: declared_plansOrderByWithRelationInput | declared_plansOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing declared_plans.
     */
    cursor?: declared_plansWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` declared_plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` declared_plans.
     */
    skip?: number
    distinct?: Declared_plansScalarFieldEnum | Declared_plansScalarFieldEnum[]
  }

  /**
   * declared_plans create
   */
  export type declared_plansCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
    /**
     * The data needed to create a declared_plans.
     */
    data: XOR<declared_plansCreateInput, declared_plansUncheckedCreateInput>
  }

  /**
   * declared_plans createMany
   */
  export type declared_plansCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many declared_plans.
     */
    data: declared_plansCreateManyInput | declared_plansCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * declared_plans update
   */
  export type declared_plansUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
    /**
     * The data needed to update a declared_plans.
     */
    data: XOR<declared_plansUpdateInput, declared_plansUncheckedUpdateInput>
    /**
     * Choose, which declared_plans to update.
     */
    where: declared_plansWhereUniqueInput
  }

  /**
   * declared_plans updateMany
   */
  export type declared_plansUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update declared_plans.
     */
    data: XOR<declared_plansUpdateManyMutationInput, declared_plansUncheckedUpdateManyInput>
    /**
     * Filter which declared_plans to update
     */
    where?: declared_plansWhereInput
    /**
     * Limit how many declared_plans to update.
     */
    limit?: number
  }

  /**
   * declared_plans upsert
   */
  export type declared_plansUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
    /**
     * The filter to search for the declared_plans to update in case it exists.
     */
    where: declared_plansWhereUniqueInput
    /**
     * In case the declared_plans found by the `where` argument doesn't exist, create a new declared_plans with this data.
     */
    create: XOR<declared_plansCreateInput, declared_plansUncheckedCreateInput>
    /**
     * In case the declared_plans was found with the provided `where` argument, update it with this data.
     */
    update: XOR<declared_plansUpdateInput, declared_plansUncheckedUpdateInput>
  }

  /**
   * declared_plans delete
   */
  export type declared_plansDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
    /**
     * Filter which declared_plans to delete.
     */
    where: declared_plansWhereUniqueInput
  }

  /**
   * declared_plans deleteMany
   */
  export type declared_plansDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which declared_plans to delete
     */
    where?: declared_plansWhereInput
    /**
     * Limit how many declared_plans to delete.
     */
    limit?: number
  }

  /**
   * declared_plans.course_reservations
   */
  export type declared_plans$course_reservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    where?: course_reservationsWhereInput
    orderBy?: course_reservationsOrderByWithRelationInput | course_reservationsOrderByWithRelationInput[]
    cursor?: course_reservationsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Course_reservationsScalarFieldEnum | Course_reservationsScalarFieldEnum[]
  }

  /**
   * declared_plans.study_plans
   */
  export type declared_plans$study_plansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
    where?: study_plansWhereInput
  }

  /**
   * declared_plans without action
   */
  export type declared_plansDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
  }


  /**
   * Model study_plans
   */

  export type AggregateStudy_plans = {
    _count: Study_plansCountAggregateOutputType | null
    _avg: Study_plansAvgAggregateOutputType | null
    _sum: Study_plansSumAggregateOutputType | null
    _min: Study_plansMinAggregateOutputType | null
    _max: Study_plansMaxAggregateOutputType | null
  }

  export type Study_plansAvgAggregateOutputType = {
    id: number | null
  }

  export type Study_plansSumAggregateOutputType = {
    id: number | null
  }

  export type Study_plansMinAggregateOutputType = {
    id: number | null
    plan_code: string | null
    name_eng: string | null
    name_th: string | null
  }

  export type Study_plansMaxAggregateOutputType = {
    id: number | null
    plan_code: string | null
    name_eng: string | null
    name_th: string | null
  }

  export type Study_plansCountAggregateOutputType = {
    id: number
    plan_code: number
    name_eng: number
    name_th: number
    _all: number
  }


  export type Study_plansAvgAggregateInputType = {
    id?: true
  }

  export type Study_plansSumAggregateInputType = {
    id?: true
  }

  export type Study_plansMinAggregateInputType = {
    id?: true
    plan_code?: true
    name_eng?: true
    name_th?: true
  }

  export type Study_plansMaxAggregateInputType = {
    id?: true
    plan_code?: true
    name_eng?: true
    name_th?: true
  }

  export type Study_plansCountAggregateInputType = {
    id?: true
    plan_code?: true
    name_eng?: true
    name_th?: true
    _all?: true
  }

  export type Study_plansAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which study_plans to aggregate.
     */
    where?: study_plansWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of study_plans to fetch.
     */
    orderBy?: study_plansOrderByWithRelationInput | study_plansOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: study_plansWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` study_plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` study_plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned study_plans
    **/
    _count?: true | Study_plansCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Study_plansAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Study_plansSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Study_plansMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Study_plansMaxAggregateInputType
  }

  export type GetStudy_plansAggregateType<T extends Study_plansAggregateArgs> = {
        [P in keyof T & keyof AggregateStudy_plans]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudy_plans[P]>
      : GetScalarType<T[P], AggregateStudy_plans[P]>
  }




  export type study_plansGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: study_plansWhereInput
    orderBy?: study_plansOrderByWithAggregationInput | study_plansOrderByWithAggregationInput[]
    by: Study_plansScalarFieldEnum[] | Study_plansScalarFieldEnum
    having?: study_plansScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Study_plansCountAggregateInputType | true
    _avg?: Study_plansAvgAggregateInputType
    _sum?: Study_plansSumAggregateInputType
    _min?: Study_plansMinAggregateInputType
    _max?: Study_plansMaxAggregateInputType
  }

  export type Study_plansGroupByOutputType = {
    id: number
    plan_code: string
    name_eng: string
    name_th: string
    _count: Study_plansCountAggregateOutputType | null
    _avg: Study_plansAvgAggregateOutputType | null
    _sum: Study_plansSumAggregateOutputType | null
    _min: Study_plansMinAggregateOutputType | null
    _max: Study_plansMaxAggregateOutputType | null
  }

  type GetStudy_plansGroupByPayload<T extends study_plansGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Study_plansGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Study_plansGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Study_plansGroupByOutputType[P]>
            : GetScalarType<T[P], Study_plansGroupByOutputType[P]>
        }
      >
    >


  export type study_plansSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plan_code?: boolean
    name_eng?: boolean
    name_th?: boolean
    declared_plans?: boolean | study_plans$declared_plansArgs<ExtArgs>
    plan_core_courses?: boolean | study_plans$plan_core_coursesArgs<ExtArgs>
    _count?: boolean | Study_plansCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["study_plans"]>



  export type study_plansSelectScalar = {
    id?: boolean
    plan_code?: boolean
    name_eng?: boolean
    name_th?: boolean
  }

  export type study_plansOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "plan_code" | "name_eng" | "name_th", ExtArgs["result"]["study_plans"]>
  export type study_plansInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    declared_plans?: boolean | study_plans$declared_plansArgs<ExtArgs>
    plan_core_courses?: boolean | study_plans$plan_core_coursesArgs<ExtArgs>
    _count?: boolean | Study_plansCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $study_plansPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "study_plans"
    objects: {
      declared_plans: Prisma.$declared_plansPayload<ExtArgs>[]
      plan_core_courses: Prisma.$plan_core_coursesPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      plan_code: string
      name_eng: string
      name_th: string
    }, ExtArgs["result"]["study_plans"]>
    composites: {}
  }

  type study_plansGetPayload<S extends boolean | null | undefined | study_plansDefaultArgs> = $Result.GetResult<Prisma.$study_plansPayload, S>

  type study_plansCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<study_plansFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Study_plansCountAggregateInputType | true
    }

  export interface study_plansDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['study_plans'], meta: { name: 'study_plans' } }
    /**
     * Find zero or one Study_plans that matches the filter.
     * @param {study_plansFindUniqueArgs} args - Arguments to find a Study_plans
     * @example
     * // Get one Study_plans
     * const study_plans = await prisma.study_plans.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends study_plansFindUniqueArgs>(args: SelectSubset<T, study_plansFindUniqueArgs<ExtArgs>>): Prisma__study_plansClient<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Study_plans that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {study_plansFindUniqueOrThrowArgs} args - Arguments to find a Study_plans
     * @example
     * // Get one Study_plans
     * const study_plans = await prisma.study_plans.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends study_plansFindUniqueOrThrowArgs>(args: SelectSubset<T, study_plansFindUniqueOrThrowArgs<ExtArgs>>): Prisma__study_plansClient<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Study_plans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {study_plansFindFirstArgs} args - Arguments to find a Study_plans
     * @example
     * // Get one Study_plans
     * const study_plans = await prisma.study_plans.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends study_plansFindFirstArgs>(args?: SelectSubset<T, study_plansFindFirstArgs<ExtArgs>>): Prisma__study_plansClient<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Study_plans that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {study_plansFindFirstOrThrowArgs} args - Arguments to find a Study_plans
     * @example
     * // Get one Study_plans
     * const study_plans = await prisma.study_plans.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends study_plansFindFirstOrThrowArgs>(args?: SelectSubset<T, study_plansFindFirstOrThrowArgs<ExtArgs>>): Prisma__study_plansClient<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Study_plans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {study_plansFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Study_plans
     * const study_plans = await prisma.study_plans.findMany()
     * 
     * // Get first 10 Study_plans
     * const study_plans = await prisma.study_plans.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const study_plansWithIdOnly = await prisma.study_plans.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends study_plansFindManyArgs>(args?: SelectSubset<T, study_plansFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Study_plans.
     * @param {study_plansCreateArgs} args - Arguments to create a Study_plans.
     * @example
     * // Create one Study_plans
     * const Study_plans = await prisma.study_plans.create({
     *   data: {
     *     // ... data to create a Study_plans
     *   }
     * })
     * 
     */
    create<T extends study_plansCreateArgs>(args: SelectSubset<T, study_plansCreateArgs<ExtArgs>>): Prisma__study_plansClient<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Study_plans.
     * @param {study_plansCreateManyArgs} args - Arguments to create many Study_plans.
     * @example
     * // Create many Study_plans
     * const study_plans = await prisma.study_plans.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends study_plansCreateManyArgs>(args?: SelectSubset<T, study_plansCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Study_plans.
     * @param {study_plansDeleteArgs} args - Arguments to delete one Study_plans.
     * @example
     * // Delete one Study_plans
     * const Study_plans = await prisma.study_plans.delete({
     *   where: {
     *     // ... filter to delete one Study_plans
     *   }
     * })
     * 
     */
    delete<T extends study_plansDeleteArgs>(args: SelectSubset<T, study_plansDeleteArgs<ExtArgs>>): Prisma__study_plansClient<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Study_plans.
     * @param {study_plansUpdateArgs} args - Arguments to update one Study_plans.
     * @example
     * // Update one Study_plans
     * const study_plans = await prisma.study_plans.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends study_plansUpdateArgs>(args: SelectSubset<T, study_plansUpdateArgs<ExtArgs>>): Prisma__study_plansClient<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Study_plans.
     * @param {study_plansDeleteManyArgs} args - Arguments to filter Study_plans to delete.
     * @example
     * // Delete a few Study_plans
     * const { count } = await prisma.study_plans.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends study_plansDeleteManyArgs>(args?: SelectSubset<T, study_plansDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Study_plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {study_plansUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Study_plans
     * const study_plans = await prisma.study_plans.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends study_plansUpdateManyArgs>(args: SelectSubset<T, study_plansUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Study_plans.
     * @param {study_plansUpsertArgs} args - Arguments to update or create a Study_plans.
     * @example
     * // Update or create a Study_plans
     * const study_plans = await prisma.study_plans.upsert({
     *   create: {
     *     // ... data to create a Study_plans
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Study_plans we want to update
     *   }
     * })
     */
    upsert<T extends study_plansUpsertArgs>(args: SelectSubset<T, study_plansUpsertArgs<ExtArgs>>): Prisma__study_plansClient<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Study_plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {study_plansCountArgs} args - Arguments to filter Study_plans to count.
     * @example
     * // Count the number of Study_plans
     * const count = await prisma.study_plans.count({
     *   where: {
     *     // ... the filter for the Study_plans we want to count
     *   }
     * })
    **/
    count<T extends study_plansCountArgs>(
      args?: Subset<T, study_plansCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Study_plansCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Study_plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Study_plansAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Study_plansAggregateArgs>(args: Subset<T, Study_plansAggregateArgs>): Prisma.PrismaPromise<GetStudy_plansAggregateType<T>>

    /**
     * Group by Study_plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {study_plansGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends study_plansGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: study_plansGroupByArgs['orderBy'] }
        : { orderBy?: study_plansGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, study_plansGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudy_plansGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the study_plans model
   */
  readonly fields: study_plansFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for study_plans.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__study_plansClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    declared_plans<T extends study_plans$declared_plansArgs<ExtArgs> = {}>(args?: Subset<T, study_plans$declared_plansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    plan_core_courses<T extends study_plans$plan_core_coursesArgs<ExtArgs> = {}>(args?: Subset<T, study_plans$plan_core_coursesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the study_plans model
   */
  interface study_plansFieldRefs {
    readonly id: FieldRef<"study_plans", 'Int'>
    readonly plan_code: FieldRef<"study_plans", 'String'>
    readonly name_eng: FieldRef<"study_plans", 'String'>
    readonly name_th: FieldRef<"study_plans", 'String'>
  }
    

  // Custom InputTypes
  /**
   * study_plans findUnique
   */
  export type study_plansFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
    /**
     * Filter, which study_plans to fetch.
     */
    where: study_plansWhereUniqueInput
  }

  /**
   * study_plans findUniqueOrThrow
   */
  export type study_plansFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
    /**
     * Filter, which study_plans to fetch.
     */
    where: study_plansWhereUniqueInput
  }

  /**
   * study_plans findFirst
   */
  export type study_plansFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
    /**
     * Filter, which study_plans to fetch.
     */
    where?: study_plansWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of study_plans to fetch.
     */
    orderBy?: study_plansOrderByWithRelationInput | study_plansOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for study_plans.
     */
    cursor?: study_plansWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` study_plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` study_plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of study_plans.
     */
    distinct?: Study_plansScalarFieldEnum | Study_plansScalarFieldEnum[]
  }

  /**
   * study_plans findFirstOrThrow
   */
  export type study_plansFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
    /**
     * Filter, which study_plans to fetch.
     */
    where?: study_plansWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of study_plans to fetch.
     */
    orderBy?: study_plansOrderByWithRelationInput | study_plansOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for study_plans.
     */
    cursor?: study_plansWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` study_plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` study_plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of study_plans.
     */
    distinct?: Study_plansScalarFieldEnum | Study_plansScalarFieldEnum[]
  }

  /**
   * study_plans findMany
   */
  export type study_plansFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
    /**
     * Filter, which study_plans to fetch.
     */
    where?: study_plansWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of study_plans to fetch.
     */
    orderBy?: study_plansOrderByWithRelationInput | study_plansOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing study_plans.
     */
    cursor?: study_plansWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` study_plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` study_plans.
     */
    skip?: number
    distinct?: Study_plansScalarFieldEnum | Study_plansScalarFieldEnum[]
  }

  /**
   * study_plans create
   */
  export type study_plansCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
    /**
     * The data needed to create a study_plans.
     */
    data: XOR<study_plansCreateInput, study_plansUncheckedCreateInput>
  }

  /**
   * study_plans createMany
   */
  export type study_plansCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many study_plans.
     */
    data: study_plansCreateManyInput | study_plansCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * study_plans update
   */
  export type study_plansUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
    /**
     * The data needed to update a study_plans.
     */
    data: XOR<study_plansUpdateInput, study_plansUncheckedUpdateInput>
    /**
     * Choose, which study_plans to update.
     */
    where: study_plansWhereUniqueInput
  }

  /**
   * study_plans updateMany
   */
  export type study_plansUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update study_plans.
     */
    data: XOR<study_plansUpdateManyMutationInput, study_plansUncheckedUpdateManyInput>
    /**
     * Filter which study_plans to update
     */
    where?: study_plansWhereInput
    /**
     * Limit how many study_plans to update.
     */
    limit?: number
  }

  /**
   * study_plans upsert
   */
  export type study_plansUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
    /**
     * The filter to search for the study_plans to update in case it exists.
     */
    where: study_plansWhereUniqueInput
    /**
     * In case the study_plans found by the `where` argument doesn't exist, create a new study_plans with this data.
     */
    create: XOR<study_plansCreateInput, study_plansUncheckedCreateInput>
    /**
     * In case the study_plans was found with the provided `where` argument, update it with this data.
     */
    update: XOR<study_plansUpdateInput, study_plansUncheckedUpdateInput>
  }

  /**
   * study_plans delete
   */
  export type study_plansDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
    /**
     * Filter which study_plans to delete.
     */
    where: study_plansWhereUniqueInput
  }

  /**
   * study_plans deleteMany
   */
  export type study_plansDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which study_plans to delete
     */
    where?: study_plansWhereInput
    /**
     * Limit how many study_plans to delete.
     */
    limit?: number
  }

  /**
   * study_plans.declared_plans
   */
  export type study_plans$declared_plansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the declared_plans
     */
    select?: declared_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the declared_plans
     */
    omit?: declared_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: declared_plansInclude<ExtArgs> | null
    where?: declared_plansWhereInput
    orderBy?: declared_plansOrderByWithRelationInput | declared_plansOrderByWithRelationInput[]
    cursor?: declared_plansWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Declared_plansScalarFieldEnum | Declared_plansScalarFieldEnum[]
  }

  /**
   * study_plans.plan_core_courses
   */
  export type study_plans$plan_core_coursesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    where?: plan_core_coursesWhereInput
    orderBy?: plan_core_coursesOrderByWithRelationInput | plan_core_coursesOrderByWithRelationInput[]
    cursor?: plan_core_coursesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Plan_core_coursesScalarFieldEnum | Plan_core_coursesScalarFieldEnum[]
  }

  /**
   * study_plans without action
   */
  export type study_plansDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the study_plans
     */
    select?: study_plansSelect<ExtArgs> | null
    /**
     * Omit specific fields from the study_plans
     */
    omit?: study_plansOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: study_plansInclude<ExtArgs> | null
  }


  /**
   * Model course_offerings
   */

  export type AggregateCourse_offerings = {
    _count: Course_offeringsCountAggregateOutputType | null
    _avg: Course_offeringsAvgAggregateOutputType | null
    _sum: Course_offeringsSumAggregateOutputType | null
    _min: Course_offeringsMinAggregateOutputType | null
    _max: Course_offeringsMaxAggregateOutputType | null
  }

  export type Course_offeringsAvgAggregateOutputType = {
    id: number | null
    semester_id: number | null
    course_id: number | null
    capacity: number | null
  }

  export type Course_offeringsSumAggregateOutputType = {
    id: number | null
    semester_id: number | null
    course_id: number | null
    capacity: number | null
  }

  export type Course_offeringsMinAggregateOutputType = {
    id: number | null
    semester_id: number | null
    course_id: number | null
    capacity: number | null
  }

  export type Course_offeringsMaxAggregateOutputType = {
    id: number | null
    semester_id: number | null
    course_id: number | null
    capacity: number | null
  }

  export type Course_offeringsCountAggregateOutputType = {
    id: number
    semester_id: number
    course_id: number
    capacity: number
    _all: number
  }


  export type Course_offeringsAvgAggregateInputType = {
    id?: true
    semester_id?: true
    course_id?: true
    capacity?: true
  }

  export type Course_offeringsSumAggregateInputType = {
    id?: true
    semester_id?: true
    course_id?: true
    capacity?: true
  }

  export type Course_offeringsMinAggregateInputType = {
    id?: true
    semester_id?: true
    course_id?: true
    capacity?: true
  }

  export type Course_offeringsMaxAggregateInputType = {
    id?: true
    semester_id?: true
    course_id?: true
    capacity?: true
  }

  export type Course_offeringsCountAggregateInputType = {
    id?: true
    semester_id?: true
    course_id?: true
    capacity?: true
    _all?: true
  }

  export type Course_offeringsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which course_offerings to aggregate.
     */
    where?: course_offeringsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of course_offerings to fetch.
     */
    orderBy?: course_offeringsOrderByWithRelationInput | course_offeringsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: course_offeringsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` course_offerings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` course_offerings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned course_offerings
    **/
    _count?: true | Course_offeringsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Course_offeringsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Course_offeringsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Course_offeringsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Course_offeringsMaxAggregateInputType
  }

  export type GetCourse_offeringsAggregateType<T extends Course_offeringsAggregateArgs> = {
        [P in keyof T & keyof AggregateCourse_offerings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCourse_offerings[P]>
      : GetScalarType<T[P], AggregateCourse_offerings[P]>
  }




  export type course_offeringsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: course_offeringsWhereInput
    orderBy?: course_offeringsOrderByWithAggregationInput | course_offeringsOrderByWithAggregationInput[]
    by: Course_offeringsScalarFieldEnum[] | Course_offeringsScalarFieldEnum
    having?: course_offeringsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Course_offeringsCountAggregateInputType | true
    _avg?: Course_offeringsAvgAggregateInputType
    _sum?: Course_offeringsSumAggregateInputType
    _min?: Course_offeringsMinAggregateInputType
    _max?: Course_offeringsMaxAggregateInputType
  }

  export type Course_offeringsGroupByOutputType = {
    id: number
    semester_id: number
    course_id: number
    capacity: number
    _count: Course_offeringsCountAggregateOutputType | null
    _avg: Course_offeringsAvgAggregateOutputType | null
    _sum: Course_offeringsSumAggregateOutputType | null
    _min: Course_offeringsMinAggregateOutputType | null
    _max: Course_offeringsMaxAggregateOutputType | null
  }

  type GetCourse_offeringsGroupByPayload<T extends course_offeringsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Course_offeringsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Course_offeringsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Course_offeringsGroupByOutputType[P]>
            : GetScalarType<T[P], Course_offeringsGroupByOutputType[P]>
        }
      >
    >


  export type course_offeringsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    semester_id?: boolean
    course_id?: boolean
    capacity?: boolean
    semesters?: boolean | semestersDefaultArgs<ExtArgs>
    courses?: boolean | coursesDefaultArgs<ExtArgs>
    course_reservations?: boolean | course_offerings$course_reservationsArgs<ExtArgs>
    _count?: boolean | Course_offeringsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["course_offerings"]>



  export type course_offeringsSelectScalar = {
    id?: boolean
    semester_id?: boolean
    course_id?: boolean
    capacity?: boolean
  }

  export type course_offeringsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "semester_id" | "course_id" | "capacity", ExtArgs["result"]["course_offerings"]>
  export type course_offeringsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    semesters?: boolean | semestersDefaultArgs<ExtArgs>
    courses?: boolean | coursesDefaultArgs<ExtArgs>
    course_reservations?: boolean | course_offerings$course_reservationsArgs<ExtArgs>
    _count?: boolean | Course_offeringsCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $course_offeringsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "course_offerings"
    objects: {
      semesters: Prisma.$semestersPayload<ExtArgs>
      courses: Prisma.$coursesPayload<ExtArgs>
      course_reservations: Prisma.$course_reservationsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      semester_id: number
      course_id: number
      capacity: number
    }, ExtArgs["result"]["course_offerings"]>
    composites: {}
  }

  type course_offeringsGetPayload<S extends boolean | null | undefined | course_offeringsDefaultArgs> = $Result.GetResult<Prisma.$course_offeringsPayload, S>

  type course_offeringsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<course_offeringsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Course_offeringsCountAggregateInputType | true
    }

  export interface course_offeringsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['course_offerings'], meta: { name: 'course_offerings' } }
    /**
     * Find zero or one Course_offerings that matches the filter.
     * @param {course_offeringsFindUniqueArgs} args - Arguments to find a Course_offerings
     * @example
     * // Get one Course_offerings
     * const course_offerings = await prisma.course_offerings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends course_offeringsFindUniqueArgs>(args: SelectSubset<T, course_offeringsFindUniqueArgs<ExtArgs>>): Prisma__course_offeringsClient<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Course_offerings that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {course_offeringsFindUniqueOrThrowArgs} args - Arguments to find a Course_offerings
     * @example
     * // Get one Course_offerings
     * const course_offerings = await prisma.course_offerings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends course_offeringsFindUniqueOrThrowArgs>(args: SelectSubset<T, course_offeringsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__course_offeringsClient<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Course_offerings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_offeringsFindFirstArgs} args - Arguments to find a Course_offerings
     * @example
     * // Get one Course_offerings
     * const course_offerings = await prisma.course_offerings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends course_offeringsFindFirstArgs>(args?: SelectSubset<T, course_offeringsFindFirstArgs<ExtArgs>>): Prisma__course_offeringsClient<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Course_offerings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_offeringsFindFirstOrThrowArgs} args - Arguments to find a Course_offerings
     * @example
     * // Get one Course_offerings
     * const course_offerings = await prisma.course_offerings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends course_offeringsFindFirstOrThrowArgs>(args?: SelectSubset<T, course_offeringsFindFirstOrThrowArgs<ExtArgs>>): Prisma__course_offeringsClient<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Course_offerings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_offeringsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Course_offerings
     * const course_offerings = await prisma.course_offerings.findMany()
     * 
     * // Get first 10 Course_offerings
     * const course_offerings = await prisma.course_offerings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const course_offeringsWithIdOnly = await prisma.course_offerings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends course_offeringsFindManyArgs>(args?: SelectSubset<T, course_offeringsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Course_offerings.
     * @param {course_offeringsCreateArgs} args - Arguments to create a Course_offerings.
     * @example
     * // Create one Course_offerings
     * const Course_offerings = await prisma.course_offerings.create({
     *   data: {
     *     // ... data to create a Course_offerings
     *   }
     * })
     * 
     */
    create<T extends course_offeringsCreateArgs>(args: SelectSubset<T, course_offeringsCreateArgs<ExtArgs>>): Prisma__course_offeringsClient<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Course_offerings.
     * @param {course_offeringsCreateManyArgs} args - Arguments to create many Course_offerings.
     * @example
     * // Create many Course_offerings
     * const course_offerings = await prisma.course_offerings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends course_offeringsCreateManyArgs>(args?: SelectSubset<T, course_offeringsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Course_offerings.
     * @param {course_offeringsDeleteArgs} args - Arguments to delete one Course_offerings.
     * @example
     * // Delete one Course_offerings
     * const Course_offerings = await prisma.course_offerings.delete({
     *   where: {
     *     // ... filter to delete one Course_offerings
     *   }
     * })
     * 
     */
    delete<T extends course_offeringsDeleteArgs>(args: SelectSubset<T, course_offeringsDeleteArgs<ExtArgs>>): Prisma__course_offeringsClient<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Course_offerings.
     * @param {course_offeringsUpdateArgs} args - Arguments to update one Course_offerings.
     * @example
     * // Update one Course_offerings
     * const course_offerings = await prisma.course_offerings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends course_offeringsUpdateArgs>(args: SelectSubset<T, course_offeringsUpdateArgs<ExtArgs>>): Prisma__course_offeringsClient<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Course_offerings.
     * @param {course_offeringsDeleteManyArgs} args - Arguments to filter Course_offerings to delete.
     * @example
     * // Delete a few Course_offerings
     * const { count } = await prisma.course_offerings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends course_offeringsDeleteManyArgs>(args?: SelectSubset<T, course_offeringsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Course_offerings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_offeringsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Course_offerings
     * const course_offerings = await prisma.course_offerings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends course_offeringsUpdateManyArgs>(args: SelectSubset<T, course_offeringsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Course_offerings.
     * @param {course_offeringsUpsertArgs} args - Arguments to update or create a Course_offerings.
     * @example
     * // Update or create a Course_offerings
     * const course_offerings = await prisma.course_offerings.upsert({
     *   create: {
     *     // ... data to create a Course_offerings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Course_offerings we want to update
     *   }
     * })
     */
    upsert<T extends course_offeringsUpsertArgs>(args: SelectSubset<T, course_offeringsUpsertArgs<ExtArgs>>): Prisma__course_offeringsClient<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Course_offerings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_offeringsCountArgs} args - Arguments to filter Course_offerings to count.
     * @example
     * // Count the number of Course_offerings
     * const count = await prisma.course_offerings.count({
     *   where: {
     *     // ... the filter for the Course_offerings we want to count
     *   }
     * })
    **/
    count<T extends course_offeringsCountArgs>(
      args?: Subset<T, course_offeringsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Course_offeringsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Course_offerings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Course_offeringsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Course_offeringsAggregateArgs>(args: Subset<T, Course_offeringsAggregateArgs>): Prisma.PrismaPromise<GetCourse_offeringsAggregateType<T>>

    /**
     * Group by Course_offerings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_offeringsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends course_offeringsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: course_offeringsGroupByArgs['orderBy'] }
        : { orderBy?: course_offeringsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, course_offeringsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCourse_offeringsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the course_offerings model
   */
  readonly fields: course_offeringsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for course_offerings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__course_offeringsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    semesters<T extends semestersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, semestersDefaultArgs<ExtArgs>>): Prisma__semestersClient<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    courses<T extends coursesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, coursesDefaultArgs<ExtArgs>>): Prisma__coursesClient<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    course_reservations<T extends course_offerings$course_reservationsArgs<ExtArgs> = {}>(args?: Subset<T, course_offerings$course_reservationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the course_offerings model
   */
  interface course_offeringsFieldRefs {
    readonly id: FieldRef<"course_offerings", 'Int'>
    readonly semester_id: FieldRef<"course_offerings", 'Int'>
    readonly course_id: FieldRef<"course_offerings", 'Int'>
    readonly capacity: FieldRef<"course_offerings", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * course_offerings findUnique
   */
  export type course_offeringsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    /**
     * Filter, which course_offerings to fetch.
     */
    where: course_offeringsWhereUniqueInput
  }

  /**
   * course_offerings findUniqueOrThrow
   */
  export type course_offeringsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    /**
     * Filter, which course_offerings to fetch.
     */
    where: course_offeringsWhereUniqueInput
  }

  /**
   * course_offerings findFirst
   */
  export type course_offeringsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    /**
     * Filter, which course_offerings to fetch.
     */
    where?: course_offeringsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of course_offerings to fetch.
     */
    orderBy?: course_offeringsOrderByWithRelationInput | course_offeringsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for course_offerings.
     */
    cursor?: course_offeringsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` course_offerings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` course_offerings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of course_offerings.
     */
    distinct?: Course_offeringsScalarFieldEnum | Course_offeringsScalarFieldEnum[]
  }

  /**
   * course_offerings findFirstOrThrow
   */
  export type course_offeringsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    /**
     * Filter, which course_offerings to fetch.
     */
    where?: course_offeringsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of course_offerings to fetch.
     */
    orderBy?: course_offeringsOrderByWithRelationInput | course_offeringsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for course_offerings.
     */
    cursor?: course_offeringsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` course_offerings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` course_offerings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of course_offerings.
     */
    distinct?: Course_offeringsScalarFieldEnum | Course_offeringsScalarFieldEnum[]
  }

  /**
   * course_offerings findMany
   */
  export type course_offeringsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    /**
     * Filter, which course_offerings to fetch.
     */
    where?: course_offeringsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of course_offerings to fetch.
     */
    orderBy?: course_offeringsOrderByWithRelationInput | course_offeringsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing course_offerings.
     */
    cursor?: course_offeringsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` course_offerings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` course_offerings.
     */
    skip?: number
    distinct?: Course_offeringsScalarFieldEnum | Course_offeringsScalarFieldEnum[]
  }

  /**
   * course_offerings create
   */
  export type course_offeringsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    /**
     * The data needed to create a course_offerings.
     */
    data: XOR<course_offeringsCreateInput, course_offeringsUncheckedCreateInput>
  }

  /**
   * course_offerings createMany
   */
  export type course_offeringsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many course_offerings.
     */
    data: course_offeringsCreateManyInput | course_offeringsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * course_offerings update
   */
  export type course_offeringsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    /**
     * The data needed to update a course_offerings.
     */
    data: XOR<course_offeringsUpdateInput, course_offeringsUncheckedUpdateInput>
    /**
     * Choose, which course_offerings to update.
     */
    where: course_offeringsWhereUniqueInput
  }

  /**
   * course_offerings updateMany
   */
  export type course_offeringsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update course_offerings.
     */
    data: XOR<course_offeringsUpdateManyMutationInput, course_offeringsUncheckedUpdateManyInput>
    /**
     * Filter which course_offerings to update
     */
    where?: course_offeringsWhereInput
    /**
     * Limit how many course_offerings to update.
     */
    limit?: number
  }

  /**
   * course_offerings upsert
   */
  export type course_offeringsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    /**
     * The filter to search for the course_offerings to update in case it exists.
     */
    where: course_offeringsWhereUniqueInput
    /**
     * In case the course_offerings found by the `where` argument doesn't exist, create a new course_offerings with this data.
     */
    create: XOR<course_offeringsCreateInput, course_offeringsUncheckedCreateInput>
    /**
     * In case the course_offerings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<course_offeringsUpdateInput, course_offeringsUncheckedUpdateInput>
  }

  /**
   * course_offerings delete
   */
  export type course_offeringsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    /**
     * Filter which course_offerings to delete.
     */
    where: course_offeringsWhereUniqueInput
  }

  /**
   * course_offerings deleteMany
   */
  export type course_offeringsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which course_offerings to delete
     */
    where?: course_offeringsWhereInput
    /**
     * Limit how many course_offerings to delete.
     */
    limit?: number
  }

  /**
   * course_offerings.course_reservations
   */
  export type course_offerings$course_reservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    where?: course_reservationsWhereInput
    orderBy?: course_reservationsOrderByWithRelationInput | course_reservationsOrderByWithRelationInput[]
    cursor?: course_reservationsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Course_reservationsScalarFieldEnum | Course_reservationsScalarFieldEnum[]
  }

  /**
   * course_offerings without action
   */
  export type course_offeringsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
  }


  /**
   * Model course_reservations
   */

  export type AggregateCourse_reservations = {
    _count: Course_reservationsCountAggregateOutputType | null
    _avg: Course_reservationsAvgAggregateOutputType | null
    _sum: Course_reservationsSumAggregateOutputType | null
    _min: Course_reservationsMinAggregateOutputType | null
    _max: Course_reservationsMaxAggregateOutputType | null
  }

  export type Course_reservationsAvgAggregateOutputType = {
    course_offering_id: number | null
  }

  export type Course_reservationsSumAggregateOutputType = {
    course_offering_id: number | null
  }

  export type Course_reservationsMinAggregateOutputType = {
    student_id: string | null
    course_offering_id: number | null
    reserved_at: Date | null
  }

  export type Course_reservationsMaxAggregateOutputType = {
    student_id: string | null
    course_offering_id: number | null
    reserved_at: Date | null
  }

  export type Course_reservationsCountAggregateOutputType = {
    student_id: number
    course_offering_id: number
    reserved_at: number
    _all: number
  }


  export type Course_reservationsAvgAggregateInputType = {
    course_offering_id?: true
  }

  export type Course_reservationsSumAggregateInputType = {
    course_offering_id?: true
  }

  export type Course_reservationsMinAggregateInputType = {
    student_id?: true
    course_offering_id?: true
    reserved_at?: true
  }

  export type Course_reservationsMaxAggregateInputType = {
    student_id?: true
    course_offering_id?: true
    reserved_at?: true
  }

  export type Course_reservationsCountAggregateInputType = {
    student_id?: true
    course_offering_id?: true
    reserved_at?: true
    _all?: true
  }

  export type Course_reservationsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which course_reservations to aggregate.
     */
    where?: course_reservationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of course_reservations to fetch.
     */
    orderBy?: course_reservationsOrderByWithRelationInput | course_reservationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: course_reservationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` course_reservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` course_reservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned course_reservations
    **/
    _count?: true | Course_reservationsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Course_reservationsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Course_reservationsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Course_reservationsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Course_reservationsMaxAggregateInputType
  }

  export type GetCourse_reservationsAggregateType<T extends Course_reservationsAggregateArgs> = {
        [P in keyof T & keyof AggregateCourse_reservations]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCourse_reservations[P]>
      : GetScalarType<T[P], AggregateCourse_reservations[P]>
  }




  export type course_reservationsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: course_reservationsWhereInput
    orderBy?: course_reservationsOrderByWithAggregationInput | course_reservationsOrderByWithAggregationInput[]
    by: Course_reservationsScalarFieldEnum[] | Course_reservationsScalarFieldEnum
    having?: course_reservationsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Course_reservationsCountAggregateInputType | true
    _avg?: Course_reservationsAvgAggregateInputType
    _sum?: Course_reservationsSumAggregateInputType
    _min?: Course_reservationsMinAggregateInputType
    _max?: Course_reservationsMaxAggregateInputType
  }

  export type Course_reservationsGroupByOutputType = {
    student_id: string
    course_offering_id: number
    reserved_at: Date
    _count: Course_reservationsCountAggregateOutputType | null
    _avg: Course_reservationsAvgAggregateOutputType | null
    _sum: Course_reservationsSumAggregateOutputType | null
    _min: Course_reservationsMinAggregateOutputType | null
    _max: Course_reservationsMaxAggregateOutputType | null
  }

  type GetCourse_reservationsGroupByPayload<T extends course_reservationsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Course_reservationsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Course_reservationsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Course_reservationsGroupByOutputType[P]>
            : GetScalarType<T[P], Course_reservationsGroupByOutputType[P]>
        }
      >
    >


  export type course_reservationsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    student_id?: boolean
    course_offering_id?: boolean
    reserved_at?: boolean
    course_offerings?: boolean | course_offeringsDefaultArgs<ExtArgs>
    declared_plans?: boolean | declared_plansDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["course_reservations"]>



  export type course_reservationsSelectScalar = {
    student_id?: boolean
    course_offering_id?: boolean
    reserved_at?: boolean
  }

  export type course_reservationsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"student_id" | "course_offering_id" | "reserved_at", ExtArgs["result"]["course_reservations"]>
  export type course_reservationsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    course_offerings?: boolean | course_offeringsDefaultArgs<ExtArgs>
    declared_plans?: boolean | declared_plansDefaultArgs<ExtArgs>
  }

  export type $course_reservationsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "course_reservations"
    objects: {
      course_offerings: Prisma.$course_offeringsPayload<ExtArgs>
      declared_plans: Prisma.$declared_plansPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      student_id: string
      course_offering_id: number
      reserved_at: Date
    }, ExtArgs["result"]["course_reservations"]>
    composites: {}
  }

  type course_reservationsGetPayload<S extends boolean | null | undefined | course_reservationsDefaultArgs> = $Result.GetResult<Prisma.$course_reservationsPayload, S>

  type course_reservationsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<course_reservationsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Course_reservationsCountAggregateInputType | true
    }

  export interface course_reservationsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['course_reservations'], meta: { name: 'course_reservations' } }
    /**
     * Find zero or one Course_reservations that matches the filter.
     * @param {course_reservationsFindUniqueArgs} args - Arguments to find a Course_reservations
     * @example
     * // Get one Course_reservations
     * const course_reservations = await prisma.course_reservations.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends course_reservationsFindUniqueArgs>(args: SelectSubset<T, course_reservationsFindUniqueArgs<ExtArgs>>): Prisma__course_reservationsClient<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Course_reservations that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {course_reservationsFindUniqueOrThrowArgs} args - Arguments to find a Course_reservations
     * @example
     * // Get one Course_reservations
     * const course_reservations = await prisma.course_reservations.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends course_reservationsFindUniqueOrThrowArgs>(args: SelectSubset<T, course_reservationsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__course_reservationsClient<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Course_reservations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_reservationsFindFirstArgs} args - Arguments to find a Course_reservations
     * @example
     * // Get one Course_reservations
     * const course_reservations = await prisma.course_reservations.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends course_reservationsFindFirstArgs>(args?: SelectSubset<T, course_reservationsFindFirstArgs<ExtArgs>>): Prisma__course_reservationsClient<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Course_reservations that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_reservationsFindFirstOrThrowArgs} args - Arguments to find a Course_reservations
     * @example
     * // Get one Course_reservations
     * const course_reservations = await prisma.course_reservations.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends course_reservationsFindFirstOrThrowArgs>(args?: SelectSubset<T, course_reservationsFindFirstOrThrowArgs<ExtArgs>>): Prisma__course_reservationsClient<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Course_reservations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_reservationsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Course_reservations
     * const course_reservations = await prisma.course_reservations.findMany()
     * 
     * // Get first 10 Course_reservations
     * const course_reservations = await prisma.course_reservations.findMany({ take: 10 })
     * 
     * // Only select the `student_id`
     * const course_reservationsWithStudent_idOnly = await prisma.course_reservations.findMany({ select: { student_id: true } })
     * 
     */
    findMany<T extends course_reservationsFindManyArgs>(args?: SelectSubset<T, course_reservationsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Course_reservations.
     * @param {course_reservationsCreateArgs} args - Arguments to create a Course_reservations.
     * @example
     * // Create one Course_reservations
     * const Course_reservations = await prisma.course_reservations.create({
     *   data: {
     *     // ... data to create a Course_reservations
     *   }
     * })
     * 
     */
    create<T extends course_reservationsCreateArgs>(args: SelectSubset<T, course_reservationsCreateArgs<ExtArgs>>): Prisma__course_reservationsClient<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Course_reservations.
     * @param {course_reservationsCreateManyArgs} args - Arguments to create many Course_reservations.
     * @example
     * // Create many Course_reservations
     * const course_reservations = await prisma.course_reservations.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends course_reservationsCreateManyArgs>(args?: SelectSubset<T, course_reservationsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Course_reservations.
     * @param {course_reservationsDeleteArgs} args - Arguments to delete one Course_reservations.
     * @example
     * // Delete one Course_reservations
     * const Course_reservations = await prisma.course_reservations.delete({
     *   where: {
     *     // ... filter to delete one Course_reservations
     *   }
     * })
     * 
     */
    delete<T extends course_reservationsDeleteArgs>(args: SelectSubset<T, course_reservationsDeleteArgs<ExtArgs>>): Prisma__course_reservationsClient<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Course_reservations.
     * @param {course_reservationsUpdateArgs} args - Arguments to update one Course_reservations.
     * @example
     * // Update one Course_reservations
     * const course_reservations = await prisma.course_reservations.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends course_reservationsUpdateArgs>(args: SelectSubset<T, course_reservationsUpdateArgs<ExtArgs>>): Prisma__course_reservationsClient<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Course_reservations.
     * @param {course_reservationsDeleteManyArgs} args - Arguments to filter Course_reservations to delete.
     * @example
     * // Delete a few Course_reservations
     * const { count } = await prisma.course_reservations.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends course_reservationsDeleteManyArgs>(args?: SelectSubset<T, course_reservationsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Course_reservations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_reservationsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Course_reservations
     * const course_reservations = await prisma.course_reservations.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends course_reservationsUpdateManyArgs>(args: SelectSubset<T, course_reservationsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Course_reservations.
     * @param {course_reservationsUpsertArgs} args - Arguments to update or create a Course_reservations.
     * @example
     * // Update or create a Course_reservations
     * const course_reservations = await prisma.course_reservations.upsert({
     *   create: {
     *     // ... data to create a Course_reservations
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Course_reservations we want to update
     *   }
     * })
     */
    upsert<T extends course_reservationsUpsertArgs>(args: SelectSubset<T, course_reservationsUpsertArgs<ExtArgs>>): Prisma__course_reservationsClient<$Result.GetResult<Prisma.$course_reservationsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Course_reservations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_reservationsCountArgs} args - Arguments to filter Course_reservations to count.
     * @example
     * // Count the number of Course_reservations
     * const count = await prisma.course_reservations.count({
     *   where: {
     *     // ... the filter for the Course_reservations we want to count
     *   }
     * })
    **/
    count<T extends course_reservationsCountArgs>(
      args?: Subset<T, course_reservationsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Course_reservationsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Course_reservations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Course_reservationsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Course_reservationsAggregateArgs>(args: Subset<T, Course_reservationsAggregateArgs>): Prisma.PrismaPromise<GetCourse_reservationsAggregateType<T>>

    /**
     * Group by Course_reservations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {course_reservationsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends course_reservationsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: course_reservationsGroupByArgs['orderBy'] }
        : { orderBy?: course_reservationsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, course_reservationsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCourse_reservationsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the course_reservations model
   */
  readonly fields: course_reservationsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for course_reservations.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__course_reservationsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    course_offerings<T extends course_offeringsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, course_offeringsDefaultArgs<ExtArgs>>): Prisma__course_offeringsClient<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    declared_plans<T extends declared_plansDefaultArgs<ExtArgs> = {}>(args?: Subset<T, declared_plansDefaultArgs<ExtArgs>>): Prisma__declared_plansClient<$Result.GetResult<Prisma.$declared_plansPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the course_reservations model
   */
  interface course_reservationsFieldRefs {
    readonly student_id: FieldRef<"course_reservations", 'String'>
    readonly course_offering_id: FieldRef<"course_reservations", 'Int'>
    readonly reserved_at: FieldRef<"course_reservations", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * course_reservations findUnique
   */
  export type course_reservationsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    /**
     * Filter, which course_reservations to fetch.
     */
    where: course_reservationsWhereUniqueInput
  }

  /**
   * course_reservations findUniqueOrThrow
   */
  export type course_reservationsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    /**
     * Filter, which course_reservations to fetch.
     */
    where: course_reservationsWhereUniqueInput
  }

  /**
   * course_reservations findFirst
   */
  export type course_reservationsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    /**
     * Filter, which course_reservations to fetch.
     */
    where?: course_reservationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of course_reservations to fetch.
     */
    orderBy?: course_reservationsOrderByWithRelationInput | course_reservationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for course_reservations.
     */
    cursor?: course_reservationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` course_reservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` course_reservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of course_reservations.
     */
    distinct?: Course_reservationsScalarFieldEnum | Course_reservationsScalarFieldEnum[]
  }

  /**
   * course_reservations findFirstOrThrow
   */
  export type course_reservationsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    /**
     * Filter, which course_reservations to fetch.
     */
    where?: course_reservationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of course_reservations to fetch.
     */
    orderBy?: course_reservationsOrderByWithRelationInput | course_reservationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for course_reservations.
     */
    cursor?: course_reservationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` course_reservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` course_reservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of course_reservations.
     */
    distinct?: Course_reservationsScalarFieldEnum | Course_reservationsScalarFieldEnum[]
  }

  /**
   * course_reservations findMany
   */
  export type course_reservationsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    /**
     * Filter, which course_reservations to fetch.
     */
    where?: course_reservationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of course_reservations to fetch.
     */
    orderBy?: course_reservationsOrderByWithRelationInput | course_reservationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing course_reservations.
     */
    cursor?: course_reservationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` course_reservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` course_reservations.
     */
    skip?: number
    distinct?: Course_reservationsScalarFieldEnum | Course_reservationsScalarFieldEnum[]
  }

  /**
   * course_reservations create
   */
  export type course_reservationsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    /**
     * The data needed to create a course_reservations.
     */
    data: XOR<course_reservationsCreateInput, course_reservationsUncheckedCreateInput>
  }

  /**
   * course_reservations createMany
   */
  export type course_reservationsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many course_reservations.
     */
    data: course_reservationsCreateManyInput | course_reservationsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * course_reservations update
   */
  export type course_reservationsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    /**
     * The data needed to update a course_reservations.
     */
    data: XOR<course_reservationsUpdateInput, course_reservationsUncheckedUpdateInput>
    /**
     * Choose, which course_reservations to update.
     */
    where: course_reservationsWhereUniqueInput
  }

  /**
   * course_reservations updateMany
   */
  export type course_reservationsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update course_reservations.
     */
    data: XOR<course_reservationsUpdateManyMutationInput, course_reservationsUncheckedUpdateManyInput>
    /**
     * Filter which course_reservations to update
     */
    where?: course_reservationsWhereInput
    /**
     * Limit how many course_reservations to update.
     */
    limit?: number
  }

  /**
   * course_reservations upsert
   */
  export type course_reservationsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    /**
     * The filter to search for the course_reservations to update in case it exists.
     */
    where: course_reservationsWhereUniqueInput
    /**
     * In case the course_reservations found by the `where` argument doesn't exist, create a new course_reservations with this data.
     */
    create: XOR<course_reservationsCreateInput, course_reservationsUncheckedCreateInput>
    /**
     * In case the course_reservations was found with the provided `where` argument, update it with this data.
     */
    update: XOR<course_reservationsUpdateInput, course_reservationsUncheckedUpdateInput>
  }

  /**
   * course_reservations delete
   */
  export type course_reservationsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
    /**
     * Filter which course_reservations to delete.
     */
    where: course_reservationsWhereUniqueInput
  }

  /**
   * course_reservations deleteMany
   */
  export type course_reservationsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which course_reservations to delete
     */
    where?: course_reservationsWhereInput
    /**
     * Limit how many course_reservations to delete.
     */
    limit?: number
  }

  /**
   * course_reservations without action
   */
  export type course_reservationsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_reservations
     */
    select?: course_reservationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_reservations
     */
    omit?: course_reservationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_reservationsInclude<ExtArgs> | null
  }


  /**
   * Model courses
   */

  export type AggregateCourses = {
    _count: CoursesCountAggregateOutputType | null
    _avg: CoursesAvgAggregateOutputType | null
    _sum: CoursesSumAggregateOutputType | null
    _min: CoursesMinAggregateOutputType | null
    _max: CoursesMaxAggregateOutputType | null
  }

  export type CoursesAvgAggregateOutputType = {
    id: number | null
    credits: number | null
  }

  export type CoursesSumAggregateOutputType = {
    id: number | null
    credits: number | null
  }

  export type CoursesMinAggregateOutputType = {
    id: number | null
    code: string | null
    title: string | null
    credits: number | null
  }

  export type CoursesMaxAggregateOutputType = {
    id: number | null
    code: string | null
    title: string | null
    credits: number | null
  }

  export type CoursesCountAggregateOutputType = {
    id: number
    code: number
    title: number
    credits: number
    _all: number
  }


  export type CoursesAvgAggregateInputType = {
    id?: true
    credits?: true
  }

  export type CoursesSumAggregateInputType = {
    id?: true
    credits?: true
  }

  export type CoursesMinAggregateInputType = {
    id?: true
    code?: true
    title?: true
    credits?: true
  }

  export type CoursesMaxAggregateInputType = {
    id?: true
    code?: true
    title?: true
    credits?: true
  }

  export type CoursesCountAggregateInputType = {
    id?: true
    code?: true
    title?: true
    credits?: true
    _all?: true
  }

  export type CoursesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which courses to aggregate.
     */
    where?: coursesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of courses to fetch.
     */
    orderBy?: coursesOrderByWithRelationInput | coursesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: coursesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` courses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` courses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned courses
    **/
    _count?: true | CoursesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CoursesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CoursesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CoursesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CoursesMaxAggregateInputType
  }

  export type GetCoursesAggregateType<T extends CoursesAggregateArgs> = {
        [P in keyof T & keyof AggregateCourses]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCourses[P]>
      : GetScalarType<T[P], AggregateCourses[P]>
  }




  export type coursesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: coursesWhereInput
    orderBy?: coursesOrderByWithAggregationInput | coursesOrderByWithAggregationInput[]
    by: CoursesScalarFieldEnum[] | CoursesScalarFieldEnum
    having?: coursesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CoursesCountAggregateInputType | true
    _avg?: CoursesAvgAggregateInputType
    _sum?: CoursesSumAggregateInputType
    _min?: CoursesMinAggregateInputType
    _max?: CoursesMaxAggregateInputType
  }

  export type CoursesGroupByOutputType = {
    id: number
    code: string
    title: string
    credits: number
    _count: CoursesCountAggregateOutputType | null
    _avg: CoursesAvgAggregateOutputType | null
    _sum: CoursesSumAggregateOutputType | null
    _min: CoursesMinAggregateOutputType | null
    _max: CoursesMaxAggregateOutputType | null
  }

  type GetCoursesGroupByPayload<T extends coursesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CoursesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CoursesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CoursesGroupByOutputType[P]>
            : GetScalarType<T[P], CoursesGroupByOutputType[P]>
        }
      >
    >


  export type coursesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    title?: boolean
    credits?: boolean
    course_offerings?: boolean | courses$course_offeringsArgs<ExtArgs>
    plan_core_courses?: boolean | courses$plan_core_coursesArgs<ExtArgs>
    _count?: boolean | CoursesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["courses"]>



  export type coursesSelectScalar = {
    id?: boolean
    code?: boolean
    title?: boolean
    credits?: boolean
  }

  export type coursesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "title" | "credits", ExtArgs["result"]["courses"]>
  export type coursesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    course_offerings?: boolean | courses$course_offeringsArgs<ExtArgs>
    plan_core_courses?: boolean | courses$plan_core_coursesArgs<ExtArgs>
    _count?: boolean | CoursesCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $coursesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "courses"
    objects: {
      course_offerings: Prisma.$course_offeringsPayload<ExtArgs>[]
      plan_core_courses: Prisma.$plan_core_coursesPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      title: string
      credits: number
    }, ExtArgs["result"]["courses"]>
    composites: {}
  }

  type coursesGetPayload<S extends boolean | null | undefined | coursesDefaultArgs> = $Result.GetResult<Prisma.$coursesPayload, S>

  type coursesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<coursesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CoursesCountAggregateInputType | true
    }

  export interface coursesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['courses'], meta: { name: 'courses' } }
    /**
     * Find zero or one Courses that matches the filter.
     * @param {coursesFindUniqueArgs} args - Arguments to find a Courses
     * @example
     * // Get one Courses
     * const courses = await prisma.courses.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends coursesFindUniqueArgs>(args: SelectSubset<T, coursesFindUniqueArgs<ExtArgs>>): Prisma__coursesClient<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Courses that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {coursesFindUniqueOrThrowArgs} args - Arguments to find a Courses
     * @example
     * // Get one Courses
     * const courses = await prisma.courses.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends coursesFindUniqueOrThrowArgs>(args: SelectSubset<T, coursesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__coursesClient<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Courses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {coursesFindFirstArgs} args - Arguments to find a Courses
     * @example
     * // Get one Courses
     * const courses = await prisma.courses.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends coursesFindFirstArgs>(args?: SelectSubset<T, coursesFindFirstArgs<ExtArgs>>): Prisma__coursesClient<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Courses that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {coursesFindFirstOrThrowArgs} args - Arguments to find a Courses
     * @example
     * // Get one Courses
     * const courses = await prisma.courses.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends coursesFindFirstOrThrowArgs>(args?: SelectSubset<T, coursesFindFirstOrThrowArgs<ExtArgs>>): Prisma__coursesClient<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Courses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {coursesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Courses
     * const courses = await prisma.courses.findMany()
     * 
     * // Get first 10 Courses
     * const courses = await prisma.courses.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const coursesWithIdOnly = await prisma.courses.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends coursesFindManyArgs>(args?: SelectSubset<T, coursesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Courses.
     * @param {coursesCreateArgs} args - Arguments to create a Courses.
     * @example
     * // Create one Courses
     * const Courses = await prisma.courses.create({
     *   data: {
     *     // ... data to create a Courses
     *   }
     * })
     * 
     */
    create<T extends coursesCreateArgs>(args: SelectSubset<T, coursesCreateArgs<ExtArgs>>): Prisma__coursesClient<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Courses.
     * @param {coursesCreateManyArgs} args - Arguments to create many Courses.
     * @example
     * // Create many Courses
     * const courses = await prisma.courses.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends coursesCreateManyArgs>(args?: SelectSubset<T, coursesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Courses.
     * @param {coursesDeleteArgs} args - Arguments to delete one Courses.
     * @example
     * // Delete one Courses
     * const Courses = await prisma.courses.delete({
     *   where: {
     *     // ... filter to delete one Courses
     *   }
     * })
     * 
     */
    delete<T extends coursesDeleteArgs>(args: SelectSubset<T, coursesDeleteArgs<ExtArgs>>): Prisma__coursesClient<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Courses.
     * @param {coursesUpdateArgs} args - Arguments to update one Courses.
     * @example
     * // Update one Courses
     * const courses = await prisma.courses.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends coursesUpdateArgs>(args: SelectSubset<T, coursesUpdateArgs<ExtArgs>>): Prisma__coursesClient<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Courses.
     * @param {coursesDeleteManyArgs} args - Arguments to filter Courses to delete.
     * @example
     * // Delete a few Courses
     * const { count } = await prisma.courses.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends coursesDeleteManyArgs>(args?: SelectSubset<T, coursesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Courses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {coursesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Courses
     * const courses = await prisma.courses.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends coursesUpdateManyArgs>(args: SelectSubset<T, coursesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Courses.
     * @param {coursesUpsertArgs} args - Arguments to update or create a Courses.
     * @example
     * // Update or create a Courses
     * const courses = await prisma.courses.upsert({
     *   create: {
     *     // ... data to create a Courses
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Courses we want to update
     *   }
     * })
     */
    upsert<T extends coursesUpsertArgs>(args: SelectSubset<T, coursesUpsertArgs<ExtArgs>>): Prisma__coursesClient<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Courses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {coursesCountArgs} args - Arguments to filter Courses to count.
     * @example
     * // Count the number of Courses
     * const count = await prisma.courses.count({
     *   where: {
     *     // ... the filter for the Courses we want to count
     *   }
     * })
    **/
    count<T extends coursesCountArgs>(
      args?: Subset<T, coursesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CoursesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Courses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CoursesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CoursesAggregateArgs>(args: Subset<T, CoursesAggregateArgs>): Prisma.PrismaPromise<GetCoursesAggregateType<T>>

    /**
     * Group by Courses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {coursesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends coursesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: coursesGroupByArgs['orderBy'] }
        : { orderBy?: coursesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, coursesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCoursesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the courses model
   */
  readonly fields: coursesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for courses.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__coursesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    course_offerings<T extends courses$course_offeringsArgs<ExtArgs> = {}>(args?: Subset<T, courses$course_offeringsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    plan_core_courses<T extends courses$plan_core_coursesArgs<ExtArgs> = {}>(args?: Subset<T, courses$plan_core_coursesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the courses model
   */
  interface coursesFieldRefs {
    readonly id: FieldRef<"courses", 'Int'>
    readonly code: FieldRef<"courses", 'String'>
    readonly title: FieldRef<"courses", 'String'>
    readonly credits: FieldRef<"courses", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * courses findUnique
   */
  export type coursesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the courses
     */
    select?: coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the courses
     */
    omit?: coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: coursesInclude<ExtArgs> | null
    /**
     * Filter, which courses to fetch.
     */
    where: coursesWhereUniqueInput
  }

  /**
   * courses findUniqueOrThrow
   */
  export type coursesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the courses
     */
    select?: coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the courses
     */
    omit?: coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: coursesInclude<ExtArgs> | null
    /**
     * Filter, which courses to fetch.
     */
    where: coursesWhereUniqueInput
  }

  /**
   * courses findFirst
   */
  export type coursesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the courses
     */
    select?: coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the courses
     */
    omit?: coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: coursesInclude<ExtArgs> | null
    /**
     * Filter, which courses to fetch.
     */
    where?: coursesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of courses to fetch.
     */
    orderBy?: coursesOrderByWithRelationInput | coursesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for courses.
     */
    cursor?: coursesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` courses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` courses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of courses.
     */
    distinct?: CoursesScalarFieldEnum | CoursesScalarFieldEnum[]
  }

  /**
   * courses findFirstOrThrow
   */
  export type coursesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the courses
     */
    select?: coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the courses
     */
    omit?: coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: coursesInclude<ExtArgs> | null
    /**
     * Filter, which courses to fetch.
     */
    where?: coursesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of courses to fetch.
     */
    orderBy?: coursesOrderByWithRelationInput | coursesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for courses.
     */
    cursor?: coursesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` courses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` courses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of courses.
     */
    distinct?: CoursesScalarFieldEnum | CoursesScalarFieldEnum[]
  }

  /**
   * courses findMany
   */
  export type coursesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the courses
     */
    select?: coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the courses
     */
    omit?: coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: coursesInclude<ExtArgs> | null
    /**
     * Filter, which courses to fetch.
     */
    where?: coursesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of courses to fetch.
     */
    orderBy?: coursesOrderByWithRelationInput | coursesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing courses.
     */
    cursor?: coursesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` courses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` courses.
     */
    skip?: number
    distinct?: CoursesScalarFieldEnum | CoursesScalarFieldEnum[]
  }

  /**
   * courses create
   */
  export type coursesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the courses
     */
    select?: coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the courses
     */
    omit?: coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: coursesInclude<ExtArgs> | null
    /**
     * The data needed to create a courses.
     */
    data: XOR<coursesCreateInput, coursesUncheckedCreateInput>
  }

  /**
   * courses createMany
   */
  export type coursesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many courses.
     */
    data: coursesCreateManyInput | coursesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * courses update
   */
  export type coursesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the courses
     */
    select?: coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the courses
     */
    omit?: coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: coursesInclude<ExtArgs> | null
    /**
     * The data needed to update a courses.
     */
    data: XOR<coursesUpdateInput, coursesUncheckedUpdateInput>
    /**
     * Choose, which courses to update.
     */
    where: coursesWhereUniqueInput
  }

  /**
   * courses updateMany
   */
  export type coursesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update courses.
     */
    data: XOR<coursesUpdateManyMutationInput, coursesUncheckedUpdateManyInput>
    /**
     * Filter which courses to update
     */
    where?: coursesWhereInput
    /**
     * Limit how many courses to update.
     */
    limit?: number
  }

  /**
   * courses upsert
   */
  export type coursesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the courses
     */
    select?: coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the courses
     */
    omit?: coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: coursesInclude<ExtArgs> | null
    /**
     * The filter to search for the courses to update in case it exists.
     */
    where: coursesWhereUniqueInput
    /**
     * In case the courses found by the `where` argument doesn't exist, create a new courses with this data.
     */
    create: XOR<coursesCreateInput, coursesUncheckedCreateInput>
    /**
     * In case the courses was found with the provided `where` argument, update it with this data.
     */
    update: XOR<coursesUpdateInput, coursesUncheckedUpdateInput>
  }

  /**
   * courses delete
   */
  export type coursesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the courses
     */
    select?: coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the courses
     */
    omit?: coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: coursesInclude<ExtArgs> | null
    /**
     * Filter which courses to delete.
     */
    where: coursesWhereUniqueInput
  }

  /**
   * courses deleteMany
   */
  export type coursesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which courses to delete
     */
    where?: coursesWhereInput
    /**
     * Limit how many courses to delete.
     */
    limit?: number
  }

  /**
   * courses.course_offerings
   */
  export type courses$course_offeringsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    where?: course_offeringsWhereInput
    orderBy?: course_offeringsOrderByWithRelationInput | course_offeringsOrderByWithRelationInput[]
    cursor?: course_offeringsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Course_offeringsScalarFieldEnum | Course_offeringsScalarFieldEnum[]
  }

  /**
   * courses.plan_core_courses
   */
  export type courses$plan_core_coursesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    where?: plan_core_coursesWhereInput
    orderBy?: plan_core_coursesOrderByWithRelationInput | plan_core_coursesOrderByWithRelationInput[]
    cursor?: plan_core_coursesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Plan_core_coursesScalarFieldEnum | Plan_core_coursesScalarFieldEnum[]
  }

  /**
   * courses without action
   */
  export type coursesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the courses
     */
    select?: coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the courses
     */
    omit?: coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: coursesInclude<ExtArgs> | null
  }


  /**
   * Model plan_core_courses
   */

  export type AggregatePlan_core_courses = {
    _count: Plan_core_coursesCountAggregateOutputType | null
    _avg: Plan_core_coursesAvgAggregateOutputType | null
    _sum: Plan_core_coursesSumAggregateOutputType | null
    _min: Plan_core_coursesMinAggregateOutputType | null
    _max: Plan_core_coursesMaxAggregateOutputType | null
  }

  export type Plan_core_coursesAvgAggregateOutputType = {
    plan_id: number | null
    course_id: number | null
  }

  export type Plan_core_coursesSumAggregateOutputType = {
    plan_id: number | null
    course_id: number | null
  }

  export type Plan_core_coursesMinAggregateOutputType = {
    plan_id: number | null
    course_id: number | null
  }

  export type Plan_core_coursesMaxAggregateOutputType = {
    plan_id: number | null
    course_id: number | null
  }

  export type Plan_core_coursesCountAggregateOutputType = {
    plan_id: number
    course_id: number
    _all: number
  }


  export type Plan_core_coursesAvgAggregateInputType = {
    plan_id?: true
    course_id?: true
  }

  export type Plan_core_coursesSumAggregateInputType = {
    plan_id?: true
    course_id?: true
  }

  export type Plan_core_coursesMinAggregateInputType = {
    plan_id?: true
    course_id?: true
  }

  export type Plan_core_coursesMaxAggregateInputType = {
    plan_id?: true
    course_id?: true
  }

  export type Plan_core_coursesCountAggregateInputType = {
    plan_id?: true
    course_id?: true
    _all?: true
  }

  export type Plan_core_coursesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which plan_core_courses to aggregate.
     */
    where?: plan_core_coursesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of plan_core_courses to fetch.
     */
    orderBy?: plan_core_coursesOrderByWithRelationInput | plan_core_coursesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: plan_core_coursesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` plan_core_courses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` plan_core_courses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned plan_core_courses
    **/
    _count?: true | Plan_core_coursesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Plan_core_coursesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Plan_core_coursesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Plan_core_coursesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Plan_core_coursesMaxAggregateInputType
  }

  export type GetPlan_core_coursesAggregateType<T extends Plan_core_coursesAggregateArgs> = {
        [P in keyof T & keyof AggregatePlan_core_courses]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlan_core_courses[P]>
      : GetScalarType<T[P], AggregatePlan_core_courses[P]>
  }




  export type plan_core_coursesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: plan_core_coursesWhereInput
    orderBy?: plan_core_coursesOrderByWithAggregationInput | plan_core_coursesOrderByWithAggregationInput[]
    by: Plan_core_coursesScalarFieldEnum[] | Plan_core_coursesScalarFieldEnum
    having?: plan_core_coursesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Plan_core_coursesCountAggregateInputType | true
    _avg?: Plan_core_coursesAvgAggregateInputType
    _sum?: Plan_core_coursesSumAggregateInputType
    _min?: Plan_core_coursesMinAggregateInputType
    _max?: Plan_core_coursesMaxAggregateInputType
  }

  export type Plan_core_coursesGroupByOutputType = {
    plan_id: number
    course_id: number
    _count: Plan_core_coursesCountAggregateOutputType | null
    _avg: Plan_core_coursesAvgAggregateOutputType | null
    _sum: Plan_core_coursesSumAggregateOutputType | null
    _min: Plan_core_coursesMinAggregateOutputType | null
    _max: Plan_core_coursesMaxAggregateOutputType | null
  }

  type GetPlan_core_coursesGroupByPayload<T extends plan_core_coursesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Plan_core_coursesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Plan_core_coursesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Plan_core_coursesGroupByOutputType[P]>
            : GetScalarType<T[P], Plan_core_coursesGroupByOutputType[P]>
        }
      >
    >


  export type plan_core_coursesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    plan_id?: boolean
    course_id?: boolean
    study_plans?: boolean | study_plansDefaultArgs<ExtArgs>
    courses?: boolean | coursesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["plan_core_courses"]>



  export type plan_core_coursesSelectScalar = {
    plan_id?: boolean
    course_id?: boolean
  }

  export type plan_core_coursesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"plan_id" | "course_id", ExtArgs["result"]["plan_core_courses"]>
  export type plan_core_coursesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    study_plans?: boolean | study_plansDefaultArgs<ExtArgs>
    courses?: boolean | coursesDefaultArgs<ExtArgs>
  }

  export type $plan_core_coursesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "plan_core_courses"
    objects: {
      study_plans: Prisma.$study_plansPayload<ExtArgs>
      courses: Prisma.$coursesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      plan_id: number
      course_id: number
    }, ExtArgs["result"]["plan_core_courses"]>
    composites: {}
  }

  type plan_core_coursesGetPayload<S extends boolean | null | undefined | plan_core_coursesDefaultArgs> = $Result.GetResult<Prisma.$plan_core_coursesPayload, S>

  type plan_core_coursesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<plan_core_coursesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Plan_core_coursesCountAggregateInputType | true
    }

  export interface plan_core_coursesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['plan_core_courses'], meta: { name: 'plan_core_courses' } }
    /**
     * Find zero or one Plan_core_courses that matches the filter.
     * @param {plan_core_coursesFindUniqueArgs} args - Arguments to find a Plan_core_courses
     * @example
     * // Get one Plan_core_courses
     * const plan_core_courses = await prisma.plan_core_courses.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends plan_core_coursesFindUniqueArgs>(args: SelectSubset<T, plan_core_coursesFindUniqueArgs<ExtArgs>>): Prisma__plan_core_coursesClient<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Plan_core_courses that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {plan_core_coursesFindUniqueOrThrowArgs} args - Arguments to find a Plan_core_courses
     * @example
     * // Get one Plan_core_courses
     * const plan_core_courses = await prisma.plan_core_courses.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends plan_core_coursesFindUniqueOrThrowArgs>(args: SelectSubset<T, plan_core_coursesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__plan_core_coursesClient<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Plan_core_courses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {plan_core_coursesFindFirstArgs} args - Arguments to find a Plan_core_courses
     * @example
     * // Get one Plan_core_courses
     * const plan_core_courses = await prisma.plan_core_courses.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends plan_core_coursesFindFirstArgs>(args?: SelectSubset<T, plan_core_coursesFindFirstArgs<ExtArgs>>): Prisma__plan_core_coursesClient<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Plan_core_courses that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {plan_core_coursesFindFirstOrThrowArgs} args - Arguments to find a Plan_core_courses
     * @example
     * // Get one Plan_core_courses
     * const plan_core_courses = await prisma.plan_core_courses.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends plan_core_coursesFindFirstOrThrowArgs>(args?: SelectSubset<T, plan_core_coursesFindFirstOrThrowArgs<ExtArgs>>): Prisma__plan_core_coursesClient<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Plan_core_courses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {plan_core_coursesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Plan_core_courses
     * const plan_core_courses = await prisma.plan_core_courses.findMany()
     * 
     * // Get first 10 Plan_core_courses
     * const plan_core_courses = await prisma.plan_core_courses.findMany({ take: 10 })
     * 
     * // Only select the `plan_id`
     * const plan_core_coursesWithPlan_idOnly = await prisma.plan_core_courses.findMany({ select: { plan_id: true } })
     * 
     */
    findMany<T extends plan_core_coursesFindManyArgs>(args?: SelectSubset<T, plan_core_coursesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Plan_core_courses.
     * @param {plan_core_coursesCreateArgs} args - Arguments to create a Plan_core_courses.
     * @example
     * // Create one Plan_core_courses
     * const Plan_core_courses = await prisma.plan_core_courses.create({
     *   data: {
     *     // ... data to create a Plan_core_courses
     *   }
     * })
     * 
     */
    create<T extends plan_core_coursesCreateArgs>(args: SelectSubset<T, plan_core_coursesCreateArgs<ExtArgs>>): Prisma__plan_core_coursesClient<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Plan_core_courses.
     * @param {plan_core_coursesCreateManyArgs} args - Arguments to create many Plan_core_courses.
     * @example
     * // Create many Plan_core_courses
     * const plan_core_courses = await prisma.plan_core_courses.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends plan_core_coursesCreateManyArgs>(args?: SelectSubset<T, plan_core_coursesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Plan_core_courses.
     * @param {plan_core_coursesDeleteArgs} args - Arguments to delete one Plan_core_courses.
     * @example
     * // Delete one Plan_core_courses
     * const Plan_core_courses = await prisma.plan_core_courses.delete({
     *   where: {
     *     // ... filter to delete one Plan_core_courses
     *   }
     * })
     * 
     */
    delete<T extends plan_core_coursesDeleteArgs>(args: SelectSubset<T, plan_core_coursesDeleteArgs<ExtArgs>>): Prisma__plan_core_coursesClient<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Plan_core_courses.
     * @param {plan_core_coursesUpdateArgs} args - Arguments to update one Plan_core_courses.
     * @example
     * // Update one Plan_core_courses
     * const plan_core_courses = await prisma.plan_core_courses.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends plan_core_coursesUpdateArgs>(args: SelectSubset<T, plan_core_coursesUpdateArgs<ExtArgs>>): Prisma__plan_core_coursesClient<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Plan_core_courses.
     * @param {plan_core_coursesDeleteManyArgs} args - Arguments to filter Plan_core_courses to delete.
     * @example
     * // Delete a few Plan_core_courses
     * const { count } = await prisma.plan_core_courses.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends plan_core_coursesDeleteManyArgs>(args?: SelectSubset<T, plan_core_coursesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Plan_core_courses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {plan_core_coursesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Plan_core_courses
     * const plan_core_courses = await prisma.plan_core_courses.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends plan_core_coursesUpdateManyArgs>(args: SelectSubset<T, plan_core_coursesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Plan_core_courses.
     * @param {plan_core_coursesUpsertArgs} args - Arguments to update or create a Plan_core_courses.
     * @example
     * // Update or create a Plan_core_courses
     * const plan_core_courses = await prisma.plan_core_courses.upsert({
     *   create: {
     *     // ... data to create a Plan_core_courses
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Plan_core_courses we want to update
     *   }
     * })
     */
    upsert<T extends plan_core_coursesUpsertArgs>(args: SelectSubset<T, plan_core_coursesUpsertArgs<ExtArgs>>): Prisma__plan_core_coursesClient<$Result.GetResult<Prisma.$plan_core_coursesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Plan_core_courses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {plan_core_coursesCountArgs} args - Arguments to filter Plan_core_courses to count.
     * @example
     * // Count the number of Plan_core_courses
     * const count = await prisma.plan_core_courses.count({
     *   where: {
     *     // ... the filter for the Plan_core_courses we want to count
     *   }
     * })
    **/
    count<T extends plan_core_coursesCountArgs>(
      args?: Subset<T, plan_core_coursesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Plan_core_coursesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Plan_core_courses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Plan_core_coursesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Plan_core_coursesAggregateArgs>(args: Subset<T, Plan_core_coursesAggregateArgs>): Prisma.PrismaPromise<GetPlan_core_coursesAggregateType<T>>

    /**
     * Group by Plan_core_courses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {plan_core_coursesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends plan_core_coursesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: plan_core_coursesGroupByArgs['orderBy'] }
        : { orderBy?: plan_core_coursesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, plan_core_coursesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlan_core_coursesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the plan_core_courses model
   */
  readonly fields: plan_core_coursesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for plan_core_courses.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__plan_core_coursesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    study_plans<T extends study_plansDefaultArgs<ExtArgs> = {}>(args?: Subset<T, study_plansDefaultArgs<ExtArgs>>): Prisma__study_plansClient<$Result.GetResult<Prisma.$study_plansPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    courses<T extends coursesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, coursesDefaultArgs<ExtArgs>>): Prisma__coursesClient<$Result.GetResult<Prisma.$coursesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the plan_core_courses model
   */
  interface plan_core_coursesFieldRefs {
    readonly plan_id: FieldRef<"plan_core_courses", 'Int'>
    readonly course_id: FieldRef<"plan_core_courses", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * plan_core_courses findUnique
   */
  export type plan_core_coursesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    /**
     * Filter, which plan_core_courses to fetch.
     */
    where: plan_core_coursesWhereUniqueInput
  }

  /**
   * plan_core_courses findUniqueOrThrow
   */
  export type plan_core_coursesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    /**
     * Filter, which plan_core_courses to fetch.
     */
    where: plan_core_coursesWhereUniqueInput
  }

  /**
   * plan_core_courses findFirst
   */
  export type plan_core_coursesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    /**
     * Filter, which plan_core_courses to fetch.
     */
    where?: plan_core_coursesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of plan_core_courses to fetch.
     */
    orderBy?: plan_core_coursesOrderByWithRelationInput | plan_core_coursesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for plan_core_courses.
     */
    cursor?: plan_core_coursesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` plan_core_courses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` plan_core_courses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of plan_core_courses.
     */
    distinct?: Plan_core_coursesScalarFieldEnum | Plan_core_coursesScalarFieldEnum[]
  }

  /**
   * plan_core_courses findFirstOrThrow
   */
  export type plan_core_coursesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    /**
     * Filter, which plan_core_courses to fetch.
     */
    where?: plan_core_coursesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of plan_core_courses to fetch.
     */
    orderBy?: plan_core_coursesOrderByWithRelationInput | plan_core_coursesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for plan_core_courses.
     */
    cursor?: plan_core_coursesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` plan_core_courses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` plan_core_courses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of plan_core_courses.
     */
    distinct?: Plan_core_coursesScalarFieldEnum | Plan_core_coursesScalarFieldEnum[]
  }

  /**
   * plan_core_courses findMany
   */
  export type plan_core_coursesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    /**
     * Filter, which plan_core_courses to fetch.
     */
    where?: plan_core_coursesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of plan_core_courses to fetch.
     */
    orderBy?: plan_core_coursesOrderByWithRelationInput | plan_core_coursesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing plan_core_courses.
     */
    cursor?: plan_core_coursesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` plan_core_courses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` plan_core_courses.
     */
    skip?: number
    distinct?: Plan_core_coursesScalarFieldEnum | Plan_core_coursesScalarFieldEnum[]
  }

  /**
   * plan_core_courses create
   */
  export type plan_core_coursesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    /**
     * The data needed to create a plan_core_courses.
     */
    data: XOR<plan_core_coursesCreateInput, plan_core_coursesUncheckedCreateInput>
  }

  /**
   * plan_core_courses createMany
   */
  export type plan_core_coursesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many plan_core_courses.
     */
    data: plan_core_coursesCreateManyInput | plan_core_coursesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * plan_core_courses update
   */
  export type plan_core_coursesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    /**
     * The data needed to update a plan_core_courses.
     */
    data: XOR<plan_core_coursesUpdateInput, plan_core_coursesUncheckedUpdateInput>
    /**
     * Choose, which plan_core_courses to update.
     */
    where: plan_core_coursesWhereUniqueInput
  }

  /**
   * plan_core_courses updateMany
   */
  export type plan_core_coursesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update plan_core_courses.
     */
    data: XOR<plan_core_coursesUpdateManyMutationInput, plan_core_coursesUncheckedUpdateManyInput>
    /**
     * Filter which plan_core_courses to update
     */
    where?: plan_core_coursesWhereInput
    /**
     * Limit how many plan_core_courses to update.
     */
    limit?: number
  }

  /**
   * plan_core_courses upsert
   */
  export type plan_core_coursesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    /**
     * The filter to search for the plan_core_courses to update in case it exists.
     */
    where: plan_core_coursesWhereUniqueInput
    /**
     * In case the plan_core_courses found by the `where` argument doesn't exist, create a new plan_core_courses with this data.
     */
    create: XOR<plan_core_coursesCreateInput, plan_core_coursesUncheckedCreateInput>
    /**
     * In case the plan_core_courses was found with the provided `where` argument, update it with this data.
     */
    update: XOR<plan_core_coursesUpdateInput, plan_core_coursesUncheckedUpdateInput>
  }

  /**
   * plan_core_courses delete
   */
  export type plan_core_coursesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
    /**
     * Filter which plan_core_courses to delete.
     */
    where: plan_core_coursesWhereUniqueInput
  }

  /**
   * plan_core_courses deleteMany
   */
  export type plan_core_coursesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which plan_core_courses to delete
     */
    where?: plan_core_coursesWhereInput
    /**
     * Limit how many plan_core_courses to delete.
     */
    limit?: number
  }

  /**
   * plan_core_courses without action
   */
  export type plan_core_coursesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the plan_core_courses
     */
    select?: plan_core_coursesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the plan_core_courses
     */
    omit?: plan_core_coursesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: plan_core_coursesInclude<ExtArgs> | null
  }


  /**
   * Model reservation_periods
   */

  export type AggregateReservation_periods = {
    _count: Reservation_periodsCountAggregateOutputType | null
    _avg: Reservation_periodsAvgAggregateOutputType | null
    _sum: Reservation_periodsSumAggregateOutputType | null
    _min: Reservation_periodsMinAggregateOutputType | null
    _max: Reservation_periodsMaxAggregateOutputType | null
  }

  export type Reservation_periodsAvgAggregateOutputType = {
    id: number | null
    semester_id: number | null
    cumulative_credit_limit: number | null
  }

  export type Reservation_periodsSumAggregateOutputType = {
    id: number | null
    semester_id: number | null
    cumulative_credit_limit: number | null
  }

  export type Reservation_periodsMinAggregateOutputType = {
    id: number | null
    semester_id: number | null
    start_datetime: Date | null
    end_datetime: Date | null
    cumulative_credit_limit: number | null
    is_active: boolean | null
  }

  export type Reservation_periodsMaxAggregateOutputType = {
    id: number | null
    semester_id: number | null
    start_datetime: Date | null
    end_datetime: Date | null
    cumulative_credit_limit: number | null
    is_active: boolean | null
  }

  export type Reservation_periodsCountAggregateOutputType = {
    id: number
    semester_id: number
    start_datetime: number
    end_datetime: number
    cumulative_credit_limit: number
    is_active: number
    _all: number
  }


  export type Reservation_periodsAvgAggregateInputType = {
    id?: true
    semester_id?: true
    cumulative_credit_limit?: true
  }

  export type Reservation_periodsSumAggregateInputType = {
    id?: true
    semester_id?: true
    cumulative_credit_limit?: true
  }

  export type Reservation_periodsMinAggregateInputType = {
    id?: true
    semester_id?: true
    start_datetime?: true
    end_datetime?: true
    cumulative_credit_limit?: true
    is_active?: true
  }

  export type Reservation_periodsMaxAggregateInputType = {
    id?: true
    semester_id?: true
    start_datetime?: true
    end_datetime?: true
    cumulative_credit_limit?: true
    is_active?: true
  }

  export type Reservation_periodsCountAggregateInputType = {
    id?: true
    semester_id?: true
    start_datetime?: true
    end_datetime?: true
    cumulative_credit_limit?: true
    is_active?: true
    _all?: true
  }

  export type Reservation_periodsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which reservation_periods to aggregate.
     */
    where?: reservation_periodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reservation_periods to fetch.
     */
    orderBy?: reservation_periodsOrderByWithRelationInput | reservation_periodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: reservation_periodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reservation_periods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reservation_periods.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned reservation_periods
    **/
    _count?: true | Reservation_periodsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Reservation_periodsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Reservation_periodsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Reservation_periodsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Reservation_periodsMaxAggregateInputType
  }

  export type GetReservation_periodsAggregateType<T extends Reservation_periodsAggregateArgs> = {
        [P in keyof T & keyof AggregateReservation_periods]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReservation_periods[P]>
      : GetScalarType<T[P], AggregateReservation_periods[P]>
  }




  export type reservation_periodsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: reservation_periodsWhereInput
    orderBy?: reservation_periodsOrderByWithAggregationInput | reservation_periodsOrderByWithAggregationInput[]
    by: Reservation_periodsScalarFieldEnum[] | Reservation_periodsScalarFieldEnum
    having?: reservation_periodsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Reservation_periodsCountAggregateInputType | true
    _avg?: Reservation_periodsAvgAggregateInputType
    _sum?: Reservation_periodsSumAggregateInputType
    _min?: Reservation_periodsMinAggregateInputType
    _max?: Reservation_periodsMaxAggregateInputType
  }

  export type Reservation_periodsGroupByOutputType = {
    id: number
    semester_id: number
    start_datetime: Date
    end_datetime: Date
    cumulative_credit_limit: number
    is_active: boolean
    _count: Reservation_periodsCountAggregateOutputType | null
    _avg: Reservation_periodsAvgAggregateOutputType | null
    _sum: Reservation_periodsSumAggregateOutputType | null
    _min: Reservation_periodsMinAggregateOutputType | null
    _max: Reservation_periodsMaxAggregateOutputType | null
  }

  type GetReservation_periodsGroupByPayload<T extends reservation_periodsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Reservation_periodsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Reservation_periodsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Reservation_periodsGroupByOutputType[P]>
            : GetScalarType<T[P], Reservation_periodsGroupByOutputType[P]>
        }
      >
    >


  export type reservation_periodsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    semester_id?: boolean
    start_datetime?: boolean
    end_datetime?: boolean
    cumulative_credit_limit?: boolean
    is_active?: boolean
    semesters?: boolean | semestersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reservation_periods"]>



  export type reservation_periodsSelectScalar = {
    id?: boolean
    semester_id?: boolean
    start_datetime?: boolean
    end_datetime?: boolean
    cumulative_credit_limit?: boolean
    is_active?: boolean
  }

  export type reservation_periodsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "semester_id" | "start_datetime" | "end_datetime" | "cumulative_credit_limit" | "is_active", ExtArgs["result"]["reservation_periods"]>
  export type reservation_periodsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    semesters?: boolean | semestersDefaultArgs<ExtArgs>
  }

  export type $reservation_periodsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "reservation_periods"
    objects: {
      semesters: Prisma.$semestersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      semester_id: number
      start_datetime: Date
      end_datetime: Date
      cumulative_credit_limit: number
      is_active: boolean
    }, ExtArgs["result"]["reservation_periods"]>
    composites: {}
  }

  type reservation_periodsGetPayload<S extends boolean | null | undefined | reservation_periodsDefaultArgs> = $Result.GetResult<Prisma.$reservation_periodsPayload, S>

  type reservation_periodsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<reservation_periodsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Reservation_periodsCountAggregateInputType | true
    }

  export interface reservation_periodsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['reservation_periods'], meta: { name: 'reservation_periods' } }
    /**
     * Find zero or one Reservation_periods that matches the filter.
     * @param {reservation_periodsFindUniqueArgs} args - Arguments to find a Reservation_periods
     * @example
     * // Get one Reservation_periods
     * const reservation_periods = await prisma.reservation_periods.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends reservation_periodsFindUniqueArgs>(args: SelectSubset<T, reservation_periodsFindUniqueArgs<ExtArgs>>): Prisma__reservation_periodsClient<$Result.GetResult<Prisma.$reservation_periodsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Reservation_periods that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {reservation_periodsFindUniqueOrThrowArgs} args - Arguments to find a Reservation_periods
     * @example
     * // Get one Reservation_periods
     * const reservation_periods = await prisma.reservation_periods.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends reservation_periodsFindUniqueOrThrowArgs>(args: SelectSubset<T, reservation_periodsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__reservation_periodsClient<$Result.GetResult<Prisma.$reservation_periodsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reservation_periods that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reservation_periodsFindFirstArgs} args - Arguments to find a Reservation_periods
     * @example
     * // Get one Reservation_periods
     * const reservation_periods = await prisma.reservation_periods.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends reservation_periodsFindFirstArgs>(args?: SelectSubset<T, reservation_periodsFindFirstArgs<ExtArgs>>): Prisma__reservation_periodsClient<$Result.GetResult<Prisma.$reservation_periodsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reservation_periods that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reservation_periodsFindFirstOrThrowArgs} args - Arguments to find a Reservation_periods
     * @example
     * // Get one Reservation_periods
     * const reservation_periods = await prisma.reservation_periods.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends reservation_periodsFindFirstOrThrowArgs>(args?: SelectSubset<T, reservation_periodsFindFirstOrThrowArgs<ExtArgs>>): Prisma__reservation_periodsClient<$Result.GetResult<Prisma.$reservation_periodsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reservation_periods that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reservation_periodsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reservation_periods
     * const reservation_periods = await prisma.reservation_periods.findMany()
     * 
     * // Get first 10 Reservation_periods
     * const reservation_periods = await prisma.reservation_periods.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reservation_periodsWithIdOnly = await prisma.reservation_periods.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends reservation_periodsFindManyArgs>(args?: SelectSubset<T, reservation_periodsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$reservation_periodsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Reservation_periods.
     * @param {reservation_periodsCreateArgs} args - Arguments to create a Reservation_periods.
     * @example
     * // Create one Reservation_periods
     * const Reservation_periods = await prisma.reservation_periods.create({
     *   data: {
     *     // ... data to create a Reservation_periods
     *   }
     * })
     * 
     */
    create<T extends reservation_periodsCreateArgs>(args: SelectSubset<T, reservation_periodsCreateArgs<ExtArgs>>): Prisma__reservation_periodsClient<$Result.GetResult<Prisma.$reservation_periodsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reservation_periods.
     * @param {reservation_periodsCreateManyArgs} args - Arguments to create many Reservation_periods.
     * @example
     * // Create many Reservation_periods
     * const reservation_periods = await prisma.reservation_periods.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends reservation_periodsCreateManyArgs>(args?: SelectSubset<T, reservation_periodsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Reservation_periods.
     * @param {reservation_periodsDeleteArgs} args - Arguments to delete one Reservation_periods.
     * @example
     * // Delete one Reservation_periods
     * const Reservation_periods = await prisma.reservation_periods.delete({
     *   where: {
     *     // ... filter to delete one Reservation_periods
     *   }
     * })
     * 
     */
    delete<T extends reservation_periodsDeleteArgs>(args: SelectSubset<T, reservation_periodsDeleteArgs<ExtArgs>>): Prisma__reservation_periodsClient<$Result.GetResult<Prisma.$reservation_periodsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Reservation_periods.
     * @param {reservation_periodsUpdateArgs} args - Arguments to update one Reservation_periods.
     * @example
     * // Update one Reservation_periods
     * const reservation_periods = await prisma.reservation_periods.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends reservation_periodsUpdateArgs>(args: SelectSubset<T, reservation_periodsUpdateArgs<ExtArgs>>): Prisma__reservation_periodsClient<$Result.GetResult<Prisma.$reservation_periodsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reservation_periods.
     * @param {reservation_periodsDeleteManyArgs} args - Arguments to filter Reservation_periods to delete.
     * @example
     * // Delete a few Reservation_periods
     * const { count } = await prisma.reservation_periods.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends reservation_periodsDeleteManyArgs>(args?: SelectSubset<T, reservation_periodsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reservation_periods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reservation_periodsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reservation_periods
     * const reservation_periods = await prisma.reservation_periods.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends reservation_periodsUpdateManyArgs>(args: SelectSubset<T, reservation_periodsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Reservation_periods.
     * @param {reservation_periodsUpsertArgs} args - Arguments to update or create a Reservation_periods.
     * @example
     * // Update or create a Reservation_periods
     * const reservation_periods = await prisma.reservation_periods.upsert({
     *   create: {
     *     // ... data to create a Reservation_periods
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Reservation_periods we want to update
     *   }
     * })
     */
    upsert<T extends reservation_periodsUpsertArgs>(args: SelectSubset<T, reservation_periodsUpsertArgs<ExtArgs>>): Prisma__reservation_periodsClient<$Result.GetResult<Prisma.$reservation_periodsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reservation_periods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reservation_periodsCountArgs} args - Arguments to filter Reservation_periods to count.
     * @example
     * // Count the number of Reservation_periods
     * const count = await prisma.reservation_periods.count({
     *   where: {
     *     // ... the filter for the Reservation_periods we want to count
     *   }
     * })
    **/
    count<T extends reservation_periodsCountArgs>(
      args?: Subset<T, reservation_periodsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Reservation_periodsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Reservation_periods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Reservation_periodsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Reservation_periodsAggregateArgs>(args: Subset<T, Reservation_periodsAggregateArgs>): Prisma.PrismaPromise<GetReservation_periodsAggregateType<T>>

    /**
     * Group by Reservation_periods.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reservation_periodsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends reservation_periodsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: reservation_periodsGroupByArgs['orderBy'] }
        : { orderBy?: reservation_periodsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, reservation_periodsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReservation_periodsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the reservation_periods model
   */
  readonly fields: reservation_periodsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for reservation_periods.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__reservation_periodsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    semesters<T extends semestersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, semestersDefaultArgs<ExtArgs>>): Prisma__semestersClient<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the reservation_periods model
   */
  interface reservation_periodsFieldRefs {
    readonly id: FieldRef<"reservation_periods", 'Int'>
    readonly semester_id: FieldRef<"reservation_periods", 'Int'>
    readonly start_datetime: FieldRef<"reservation_periods", 'DateTime'>
    readonly end_datetime: FieldRef<"reservation_periods", 'DateTime'>
    readonly cumulative_credit_limit: FieldRef<"reservation_periods", 'Int'>
    readonly is_active: FieldRef<"reservation_periods", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * reservation_periods findUnique
   */
  export type reservation_periodsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
    /**
     * Filter, which reservation_periods to fetch.
     */
    where: reservation_periodsWhereUniqueInput
  }

  /**
   * reservation_periods findUniqueOrThrow
   */
  export type reservation_periodsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
    /**
     * Filter, which reservation_periods to fetch.
     */
    where: reservation_periodsWhereUniqueInput
  }

  /**
   * reservation_periods findFirst
   */
  export type reservation_periodsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
    /**
     * Filter, which reservation_periods to fetch.
     */
    where?: reservation_periodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reservation_periods to fetch.
     */
    orderBy?: reservation_periodsOrderByWithRelationInput | reservation_periodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for reservation_periods.
     */
    cursor?: reservation_periodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reservation_periods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reservation_periods.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of reservation_periods.
     */
    distinct?: Reservation_periodsScalarFieldEnum | Reservation_periodsScalarFieldEnum[]
  }

  /**
   * reservation_periods findFirstOrThrow
   */
  export type reservation_periodsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
    /**
     * Filter, which reservation_periods to fetch.
     */
    where?: reservation_periodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reservation_periods to fetch.
     */
    orderBy?: reservation_periodsOrderByWithRelationInput | reservation_periodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for reservation_periods.
     */
    cursor?: reservation_periodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reservation_periods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reservation_periods.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of reservation_periods.
     */
    distinct?: Reservation_periodsScalarFieldEnum | Reservation_periodsScalarFieldEnum[]
  }

  /**
   * reservation_periods findMany
   */
  export type reservation_periodsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
    /**
     * Filter, which reservation_periods to fetch.
     */
    where?: reservation_periodsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reservation_periods to fetch.
     */
    orderBy?: reservation_periodsOrderByWithRelationInput | reservation_periodsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing reservation_periods.
     */
    cursor?: reservation_periodsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reservation_periods from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reservation_periods.
     */
    skip?: number
    distinct?: Reservation_periodsScalarFieldEnum | Reservation_periodsScalarFieldEnum[]
  }

  /**
   * reservation_periods create
   */
  export type reservation_periodsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
    /**
     * The data needed to create a reservation_periods.
     */
    data: XOR<reservation_periodsCreateInput, reservation_periodsUncheckedCreateInput>
  }

  /**
   * reservation_periods createMany
   */
  export type reservation_periodsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many reservation_periods.
     */
    data: reservation_periodsCreateManyInput | reservation_periodsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * reservation_periods update
   */
  export type reservation_periodsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
    /**
     * The data needed to update a reservation_periods.
     */
    data: XOR<reservation_periodsUpdateInput, reservation_periodsUncheckedUpdateInput>
    /**
     * Choose, which reservation_periods to update.
     */
    where: reservation_periodsWhereUniqueInput
  }

  /**
   * reservation_periods updateMany
   */
  export type reservation_periodsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update reservation_periods.
     */
    data: XOR<reservation_periodsUpdateManyMutationInput, reservation_periodsUncheckedUpdateManyInput>
    /**
     * Filter which reservation_periods to update
     */
    where?: reservation_periodsWhereInput
    /**
     * Limit how many reservation_periods to update.
     */
    limit?: number
  }

  /**
   * reservation_periods upsert
   */
  export type reservation_periodsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
    /**
     * The filter to search for the reservation_periods to update in case it exists.
     */
    where: reservation_periodsWhereUniqueInput
    /**
     * In case the reservation_periods found by the `where` argument doesn't exist, create a new reservation_periods with this data.
     */
    create: XOR<reservation_periodsCreateInput, reservation_periodsUncheckedCreateInput>
    /**
     * In case the reservation_periods was found with the provided `where` argument, update it with this data.
     */
    update: XOR<reservation_periodsUpdateInput, reservation_periodsUncheckedUpdateInput>
  }

  /**
   * reservation_periods delete
   */
  export type reservation_periodsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
    /**
     * Filter which reservation_periods to delete.
     */
    where: reservation_periodsWhereUniqueInput
  }

  /**
   * reservation_periods deleteMany
   */
  export type reservation_periodsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which reservation_periods to delete
     */
    where?: reservation_periodsWhereInput
    /**
     * Limit how many reservation_periods to delete.
     */
    limit?: number
  }

  /**
   * reservation_periods without action
   */
  export type reservation_periodsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
  }


  /**
   * Model semesters
   */

  export type AggregateSemesters = {
    _count: SemestersCountAggregateOutputType | null
    _avg: SemestersAvgAggregateOutputType | null
    _sum: SemestersSumAggregateOutputType | null
    _min: SemestersMinAggregateOutputType | null
    _max: SemestersMaxAggregateOutputType | null
  }

  export type SemestersAvgAggregateOutputType = {
    id: number | null
  }

  export type SemestersSumAggregateOutputType = {
    id: number | null
  }

  export type SemestersMinAggregateOutputType = {
    id: number | null
    name: string | null
    start_date: Date | null
    end_date: Date | null
  }

  export type SemestersMaxAggregateOutputType = {
    id: number | null
    name: string | null
    start_date: Date | null
    end_date: Date | null
  }

  export type SemestersCountAggregateOutputType = {
    id: number
    name: number
    start_date: number
    end_date: number
    _all: number
  }


  export type SemestersAvgAggregateInputType = {
    id?: true
  }

  export type SemestersSumAggregateInputType = {
    id?: true
  }

  export type SemestersMinAggregateInputType = {
    id?: true
    name?: true
    start_date?: true
    end_date?: true
  }

  export type SemestersMaxAggregateInputType = {
    id?: true
    name?: true
    start_date?: true
    end_date?: true
  }

  export type SemestersCountAggregateInputType = {
    id?: true
    name?: true
    start_date?: true
    end_date?: true
    _all?: true
  }

  export type SemestersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which semesters to aggregate.
     */
    where?: semestersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of semesters to fetch.
     */
    orderBy?: semestersOrderByWithRelationInput | semestersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: semestersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` semesters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` semesters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned semesters
    **/
    _count?: true | SemestersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SemestersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SemestersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SemestersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SemestersMaxAggregateInputType
  }

  export type GetSemestersAggregateType<T extends SemestersAggregateArgs> = {
        [P in keyof T & keyof AggregateSemesters]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSemesters[P]>
      : GetScalarType<T[P], AggregateSemesters[P]>
  }




  export type semestersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: semestersWhereInput
    orderBy?: semestersOrderByWithAggregationInput | semestersOrderByWithAggregationInput[]
    by: SemestersScalarFieldEnum[] | SemestersScalarFieldEnum
    having?: semestersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SemestersCountAggregateInputType | true
    _avg?: SemestersAvgAggregateInputType
    _sum?: SemestersSumAggregateInputType
    _min?: SemestersMinAggregateInputType
    _max?: SemestersMaxAggregateInputType
  }

  export type SemestersGroupByOutputType = {
    id: number
    name: string
    start_date: Date
    end_date: Date
    _count: SemestersCountAggregateOutputType | null
    _avg: SemestersAvgAggregateOutputType | null
    _sum: SemestersSumAggregateOutputType | null
    _min: SemestersMinAggregateOutputType | null
    _max: SemestersMaxAggregateOutputType | null
  }

  type GetSemestersGroupByPayload<T extends semestersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SemestersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SemestersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SemestersGroupByOutputType[P]>
            : GetScalarType<T[P], SemestersGroupByOutputType[P]>
        }
      >
    >


  export type semestersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    start_date?: boolean
    end_date?: boolean
    course_offerings?: boolean | semesters$course_offeringsArgs<ExtArgs>
    reservation_periods?: boolean | semesters$reservation_periodsArgs<ExtArgs>
    _count?: boolean | SemestersCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["semesters"]>



  export type semestersSelectScalar = {
    id?: boolean
    name?: boolean
    start_date?: boolean
    end_date?: boolean
  }

  export type semestersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "start_date" | "end_date", ExtArgs["result"]["semesters"]>
  export type semestersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    course_offerings?: boolean | semesters$course_offeringsArgs<ExtArgs>
    reservation_periods?: boolean | semesters$reservation_periodsArgs<ExtArgs>
    _count?: boolean | SemestersCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $semestersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "semesters"
    objects: {
      course_offerings: Prisma.$course_offeringsPayload<ExtArgs>[]
      reservation_periods: Prisma.$reservation_periodsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      start_date: Date
      end_date: Date
    }, ExtArgs["result"]["semesters"]>
    composites: {}
  }

  type semestersGetPayload<S extends boolean | null | undefined | semestersDefaultArgs> = $Result.GetResult<Prisma.$semestersPayload, S>

  type semestersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<semestersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SemestersCountAggregateInputType | true
    }

  export interface semestersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['semesters'], meta: { name: 'semesters' } }
    /**
     * Find zero or one Semesters that matches the filter.
     * @param {semestersFindUniqueArgs} args - Arguments to find a Semesters
     * @example
     * // Get one Semesters
     * const semesters = await prisma.semesters.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends semestersFindUniqueArgs>(args: SelectSubset<T, semestersFindUniqueArgs<ExtArgs>>): Prisma__semestersClient<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Semesters that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {semestersFindUniqueOrThrowArgs} args - Arguments to find a Semesters
     * @example
     * // Get one Semesters
     * const semesters = await prisma.semesters.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends semestersFindUniqueOrThrowArgs>(args: SelectSubset<T, semestersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__semestersClient<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Semesters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {semestersFindFirstArgs} args - Arguments to find a Semesters
     * @example
     * // Get one Semesters
     * const semesters = await prisma.semesters.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends semestersFindFirstArgs>(args?: SelectSubset<T, semestersFindFirstArgs<ExtArgs>>): Prisma__semestersClient<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Semesters that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {semestersFindFirstOrThrowArgs} args - Arguments to find a Semesters
     * @example
     * // Get one Semesters
     * const semesters = await prisma.semesters.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends semestersFindFirstOrThrowArgs>(args?: SelectSubset<T, semestersFindFirstOrThrowArgs<ExtArgs>>): Prisma__semestersClient<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Semesters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {semestersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Semesters
     * const semesters = await prisma.semesters.findMany()
     * 
     * // Get first 10 Semesters
     * const semesters = await prisma.semesters.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const semestersWithIdOnly = await prisma.semesters.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends semestersFindManyArgs>(args?: SelectSubset<T, semestersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Semesters.
     * @param {semestersCreateArgs} args - Arguments to create a Semesters.
     * @example
     * // Create one Semesters
     * const Semesters = await prisma.semesters.create({
     *   data: {
     *     // ... data to create a Semesters
     *   }
     * })
     * 
     */
    create<T extends semestersCreateArgs>(args: SelectSubset<T, semestersCreateArgs<ExtArgs>>): Prisma__semestersClient<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Semesters.
     * @param {semestersCreateManyArgs} args - Arguments to create many Semesters.
     * @example
     * // Create many Semesters
     * const semesters = await prisma.semesters.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends semestersCreateManyArgs>(args?: SelectSubset<T, semestersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Semesters.
     * @param {semestersDeleteArgs} args - Arguments to delete one Semesters.
     * @example
     * // Delete one Semesters
     * const Semesters = await prisma.semesters.delete({
     *   where: {
     *     // ... filter to delete one Semesters
     *   }
     * })
     * 
     */
    delete<T extends semestersDeleteArgs>(args: SelectSubset<T, semestersDeleteArgs<ExtArgs>>): Prisma__semestersClient<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Semesters.
     * @param {semestersUpdateArgs} args - Arguments to update one Semesters.
     * @example
     * // Update one Semesters
     * const semesters = await prisma.semesters.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends semestersUpdateArgs>(args: SelectSubset<T, semestersUpdateArgs<ExtArgs>>): Prisma__semestersClient<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Semesters.
     * @param {semestersDeleteManyArgs} args - Arguments to filter Semesters to delete.
     * @example
     * // Delete a few Semesters
     * const { count } = await prisma.semesters.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends semestersDeleteManyArgs>(args?: SelectSubset<T, semestersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Semesters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {semestersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Semesters
     * const semesters = await prisma.semesters.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends semestersUpdateManyArgs>(args: SelectSubset<T, semestersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Semesters.
     * @param {semestersUpsertArgs} args - Arguments to update or create a Semesters.
     * @example
     * // Update or create a Semesters
     * const semesters = await prisma.semesters.upsert({
     *   create: {
     *     // ... data to create a Semesters
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Semesters we want to update
     *   }
     * })
     */
    upsert<T extends semestersUpsertArgs>(args: SelectSubset<T, semestersUpsertArgs<ExtArgs>>): Prisma__semestersClient<$Result.GetResult<Prisma.$semestersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Semesters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {semestersCountArgs} args - Arguments to filter Semesters to count.
     * @example
     * // Count the number of Semesters
     * const count = await prisma.semesters.count({
     *   where: {
     *     // ... the filter for the Semesters we want to count
     *   }
     * })
    **/
    count<T extends semestersCountArgs>(
      args?: Subset<T, semestersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SemestersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Semesters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SemestersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SemestersAggregateArgs>(args: Subset<T, SemestersAggregateArgs>): Prisma.PrismaPromise<GetSemestersAggregateType<T>>

    /**
     * Group by Semesters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {semestersGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends semestersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: semestersGroupByArgs['orderBy'] }
        : { orderBy?: semestersGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, semestersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSemestersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the semesters model
   */
  readonly fields: semestersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for semesters.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__semestersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    course_offerings<T extends semesters$course_offeringsArgs<ExtArgs> = {}>(args?: Subset<T, semesters$course_offeringsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$course_offeringsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    reservation_periods<T extends semesters$reservation_periodsArgs<ExtArgs> = {}>(args?: Subset<T, semesters$reservation_periodsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$reservation_periodsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the semesters model
   */
  interface semestersFieldRefs {
    readonly id: FieldRef<"semesters", 'Int'>
    readonly name: FieldRef<"semesters", 'String'>
    readonly start_date: FieldRef<"semesters", 'DateTime'>
    readonly end_date: FieldRef<"semesters", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * semesters findUnique
   */
  export type semestersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the semesters
     */
    select?: semestersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the semesters
     */
    omit?: semestersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: semestersInclude<ExtArgs> | null
    /**
     * Filter, which semesters to fetch.
     */
    where: semestersWhereUniqueInput
  }

  /**
   * semesters findUniqueOrThrow
   */
  export type semestersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the semesters
     */
    select?: semestersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the semesters
     */
    omit?: semestersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: semestersInclude<ExtArgs> | null
    /**
     * Filter, which semesters to fetch.
     */
    where: semestersWhereUniqueInput
  }

  /**
   * semesters findFirst
   */
  export type semestersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the semesters
     */
    select?: semestersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the semesters
     */
    omit?: semestersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: semestersInclude<ExtArgs> | null
    /**
     * Filter, which semesters to fetch.
     */
    where?: semestersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of semesters to fetch.
     */
    orderBy?: semestersOrderByWithRelationInput | semestersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for semesters.
     */
    cursor?: semestersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` semesters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` semesters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of semesters.
     */
    distinct?: SemestersScalarFieldEnum | SemestersScalarFieldEnum[]
  }

  /**
   * semesters findFirstOrThrow
   */
  export type semestersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the semesters
     */
    select?: semestersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the semesters
     */
    omit?: semestersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: semestersInclude<ExtArgs> | null
    /**
     * Filter, which semesters to fetch.
     */
    where?: semestersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of semesters to fetch.
     */
    orderBy?: semestersOrderByWithRelationInput | semestersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for semesters.
     */
    cursor?: semestersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` semesters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` semesters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of semesters.
     */
    distinct?: SemestersScalarFieldEnum | SemestersScalarFieldEnum[]
  }

  /**
   * semesters findMany
   */
  export type semestersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the semesters
     */
    select?: semestersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the semesters
     */
    omit?: semestersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: semestersInclude<ExtArgs> | null
    /**
     * Filter, which semesters to fetch.
     */
    where?: semestersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of semesters to fetch.
     */
    orderBy?: semestersOrderByWithRelationInput | semestersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing semesters.
     */
    cursor?: semestersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` semesters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` semesters.
     */
    skip?: number
    distinct?: SemestersScalarFieldEnum | SemestersScalarFieldEnum[]
  }

  /**
   * semesters create
   */
  export type semestersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the semesters
     */
    select?: semestersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the semesters
     */
    omit?: semestersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: semestersInclude<ExtArgs> | null
    /**
     * The data needed to create a semesters.
     */
    data: XOR<semestersCreateInput, semestersUncheckedCreateInput>
  }

  /**
   * semesters createMany
   */
  export type semestersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many semesters.
     */
    data: semestersCreateManyInput | semestersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * semesters update
   */
  export type semestersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the semesters
     */
    select?: semestersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the semesters
     */
    omit?: semestersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: semestersInclude<ExtArgs> | null
    /**
     * The data needed to update a semesters.
     */
    data: XOR<semestersUpdateInput, semestersUncheckedUpdateInput>
    /**
     * Choose, which semesters to update.
     */
    where: semestersWhereUniqueInput
  }

  /**
   * semesters updateMany
   */
  export type semestersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update semesters.
     */
    data: XOR<semestersUpdateManyMutationInput, semestersUncheckedUpdateManyInput>
    /**
     * Filter which semesters to update
     */
    where?: semestersWhereInput
    /**
     * Limit how many semesters to update.
     */
    limit?: number
  }

  /**
   * semesters upsert
   */
  export type semestersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the semesters
     */
    select?: semestersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the semesters
     */
    omit?: semestersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: semestersInclude<ExtArgs> | null
    /**
     * The filter to search for the semesters to update in case it exists.
     */
    where: semestersWhereUniqueInput
    /**
     * In case the semesters found by the `where` argument doesn't exist, create a new semesters with this data.
     */
    create: XOR<semestersCreateInput, semestersUncheckedCreateInput>
    /**
     * In case the semesters was found with the provided `where` argument, update it with this data.
     */
    update: XOR<semestersUpdateInput, semestersUncheckedUpdateInput>
  }

  /**
   * semesters delete
   */
  export type semestersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the semesters
     */
    select?: semestersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the semesters
     */
    omit?: semestersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: semestersInclude<ExtArgs> | null
    /**
     * Filter which semesters to delete.
     */
    where: semestersWhereUniqueInput
  }

  /**
   * semesters deleteMany
   */
  export type semestersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which semesters to delete
     */
    where?: semestersWhereInput
    /**
     * Limit how many semesters to delete.
     */
    limit?: number
  }

  /**
   * semesters.course_offerings
   */
  export type semesters$course_offeringsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the course_offerings
     */
    select?: course_offeringsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the course_offerings
     */
    omit?: course_offeringsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: course_offeringsInclude<ExtArgs> | null
    where?: course_offeringsWhereInput
    orderBy?: course_offeringsOrderByWithRelationInput | course_offeringsOrderByWithRelationInput[]
    cursor?: course_offeringsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Course_offeringsScalarFieldEnum | Course_offeringsScalarFieldEnum[]
  }

  /**
   * semesters.reservation_periods
   */
  export type semesters$reservation_periodsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reservation_periods
     */
    select?: reservation_periodsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reservation_periods
     */
    omit?: reservation_periodsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reservation_periodsInclude<ExtArgs> | null
    where?: reservation_periodsWhereInput
    orderBy?: reservation_periodsOrderByWithRelationInput | reservation_periodsOrderByWithRelationInput[]
    cursor?: reservation_periodsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Reservation_periodsScalarFieldEnum | Reservation_periodsScalarFieldEnum[]
  }

  /**
   * semesters without action
   */
  export type semestersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the semesters
     */
    select?: semestersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the semesters
     */
    omit?: semestersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: semestersInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const Declared_plansScalarFieldEnum: {
    student_id: 'student_id',
    plan_id: 'plan_id',
    status: 'status',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type Declared_plansScalarFieldEnum = (typeof Declared_plansScalarFieldEnum)[keyof typeof Declared_plansScalarFieldEnum]


  export const Study_plansScalarFieldEnum: {
    id: 'id',
    plan_code: 'plan_code',
    name_eng: 'name_eng',
    name_th: 'name_th'
  };

  export type Study_plansScalarFieldEnum = (typeof Study_plansScalarFieldEnum)[keyof typeof Study_plansScalarFieldEnum]


  export const Course_offeringsScalarFieldEnum: {
    id: 'id',
    semester_id: 'semester_id',
    course_id: 'course_id',
    capacity: 'capacity'
  };

  export type Course_offeringsScalarFieldEnum = (typeof Course_offeringsScalarFieldEnum)[keyof typeof Course_offeringsScalarFieldEnum]


  export const Course_reservationsScalarFieldEnum: {
    student_id: 'student_id',
    course_offering_id: 'course_offering_id',
    reserved_at: 'reserved_at'
  };

  export type Course_reservationsScalarFieldEnum = (typeof Course_reservationsScalarFieldEnum)[keyof typeof Course_reservationsScalarFieldEnum]


  export const CoursesScalarFieldEnum: {
    id: 'id',
    code: 'code',
    title: 'title',
    credits: 'credits'
  };

  export type CoursesScalarFieldEnum = (typeof CoursesScalarFieldEnum)[keyof typeof CoursesScalarFieldEnum]


  export const Plan_core_coursesScalarFieldEnum: {
    plan_id: 'plan_id',
    course_id: 'course_id'
  };

  export type Plan_core_coursesScalarFieldEnum = (typeof Plan_core_coursesScalarFieldEnum)[keyof typeof Plan_core_coursesScalarFieldEnum]


  export const Reservation_periodsScalarFieldEnum: {
    id: 'id',
    semester_id: 'semester_id',
    start_datetime: 'start_datetime',
    end_datetime: 'end_datetime',
    cumulative_credit_limit: 'cumulative_credit_limit',
    is_active: 'is_active'
  };

  export type Reservation_periodsScalarFieldEnum = (typeof Reservation_periodsScalarFieldEnum)[keyof typeof Reservation_periodsScalarFieldEnum]


  export const SemestersScalarFieldEnum: {
    id: 'id',
    name: 'name',
    start_date: 'start_date',
    end_date: 'end_date'
  };

  export type SemestersScalarFieldEnum = (typeof SemestersScalarFieldEnum)[keyof typeof SemestersScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const declared_plansOrderByRelevanceFieldEnum: {
    student_id: 'student_id'
  };

  export type declared_plansOrderByRelevanceFieldEnum = (typeof declared_plansOrderByRelevanceFieldEnum)[keyof typeof declared_plansOrderByRelevanceFieldEnum]


  export const study_plansOrderByRelevanceFieldEnum: {
    plan_code: 'plan_code',
    name_eng: 'name_eng',
    name_th: 'name_th'
  };

  export type study_plansOrderByRelevanceFieldEnum = (typeof study_plansOrderByRelevanceFieldEnum)[keyof typeof study_plansOrderByRelevanceFieldEnum]


  export const course_reservationsOrderByRelevanceFieldEnum: {
    student_id: 'student_id'
  };

  export type course_reservationsOrderByRelevanceFieldEnum = (typeof course_reservationsOrderByRelevanceFieldEnum)[keyof typeof course_reservationsOrderByRelevanceFieldEnum]


  export const coursesOrderByRelevanceFieldEnum: {
    code: 'code',
    title: 'title'
  };

  export type coursesOrderByRelevanceFieldEnum = (typeof coursesOrderByRelevanceFieldEnum)[keyof typeof coursesOrderByRelevanceFieldEnum]


  export const semestersOrderByRelevanceFieldEnum: {
    name: 'name'
  };

  export type semestersOrderByRelevanceFieldEnum = (typeof semestersOrderByRelevanceFieldEnum)[keyof typeof semestersOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'declared_plans_status'
   */
  export type Enumdeclared_plans_statusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'declared_plans_status'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type declared_plansWhereInput = {
    AND?: declared_plansWhereInput | declared_plansWhereInput[]
    OR?: declared_plansWhereInput[]
    NOT?: declared_plansWhereInput | declared_plansWhereInput[]
    student_id?: StringFilter<"declared_plans"> | string
    plan_id?: IntNullableFilter<"declared_plans"> | number | null
    status?: Enumdeclared_plans_statusFilter<"declared_plans"> | $Enums.declared_plans_status
    created_at?: DateTimeFilter<"declared_plans"> | Date | string
    updated_at?: DateTimeFilter<"declared_plans"> | Date | string
    course_reservations?: Course_reservationsListRelationFilter
    study_plans?: XOR<Study_plansNullableScalarRelationFilter, study_plansWhereInput> | null
  }

  export type declared_plansOrderByWithRelationInput = {
    student_id?: SortOrder
    plan_id?: SortOrderInput | SortOrder
    status?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    course_reservations?: course_reservationsOrderByRelationAggregateInput
    study_plans?: study_plansOrderByWithRelationInput
    _relevance?: declared_plansOrderByRelevanceInput
  }

  export type declared_plansWhereUniqueInput = Prisma.AtLeast<{
    student_id?: string
    AND?: declared_plansWhereInput | declared_plansWhereInput[]
    OR?: declared_plansWhereInput[]
    NOT?: declared_plansWhereInput | declared_plansWhereInput[]
    plan_id?: IntNullableFilter<"declared_plans"> | number | null
    status?: Enumdeclared_plans_statusFilter<"declared_plans"> | $Enums.declared_plans_status
    created_at?: DateTimeFilter<"declared_plans"> | Date | string
    updated_at?: DateTimeFilter<"declared_plans"> | Date | string
    course_reservations?: Course_reservationsListRelationFilter
    study_plans?: XOR<Study_plansNullableScalarRelationFilter, study_plansWhereInput> | null
  }, "student_id">

  export type declared_plansOrderByWithAggregationInput = {
    student_id?: SortOrder
    plan_id?: SortOrderInput | SortOrder
    status?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: declared_plansCountOrderByAggregateInput
    _avg?: declared_plansAvgOrderByAggregateInput
    _max?: declared_plansMaxOrderByAggregateInput
    _min?: declared_plansMinOrderByAggregateInput
    _sum?: declared_plansSumOrderByAggregateInput
  }

  export type declared_plansScalarWhereWithAggregatesInput = {
    AND?: declared_plansScalarWhereWithAggregatesInput | declared_plansScalarWhereWithAggregatesInput[]
    OR?: declared_plansScalarWhereWithAggregatesInput[]
    NOT?: declared_plansScalarWhereWithAggregatesInput | declared_plansScalarWhereWithAggregatesInput[]
    student_id?: StringWithAggregatesFilter<"declared_plans"> | string
    plan_id?: IntNullableWithAggregatesFilter<"declared_plans"> | number | null
    status?: Enumdeclared_plans_statusWithAggregatesFilter<"declared_plans"> | $Enums.declared_plans_status
    created_at?: DateTimeWithAggregatesFilter<"declared_plans"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"declared_plans"> | Date | string
  }

  export type study_plansWhereInput = {
    AND?: study_plansWhereInput | study_plansWhereInput[]
    OR?: study_plansWhereInput[]
    NOT?: study_plansWhereInput | study_plansWhereInput[]
    id?: IntFilter<"study_plans"> | number
    plan_code?: StringFilter<"study_plans"> | string
    name_eng?: StringFilter<"study_plans"> | string
    name_th?: StringFilter<"study_plans"> | string
    declared_plans?: Declared_plansListRelationFilter
    plan_core_courses?: Plan_core_coursesListRelationFilter
  }

  export type study_plansOrderByWithRelationInput = {
    id?: SortOrder
    plan_code?: SortOrder
    name_eng?: SortOrder
    name_th?: SortOrder
    declared_plans?: declared_plansOrderByRelationAggregateInput
    plan_core_courses?: plan_core_coursesOrderByRelationAggregateInput
    _relevance?: study_plansOrderByRelevanceInput
  }

  export type study_plansWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    plan_code?: string
    AND?: study_plansWhereInput | study_plansWhereInput[]
    OR?: study_plansWhereInput[]
    NOT?: study_plansWhereInput | study_plansWhereInput[]
    name_eng?: StringFilter<"study_plans"> | string
    name_th?: StringFilter<"study_plans"> | string
    declared_plans?: Declared_plansListRelationFilter
    plan_core_courses?: Plan_core_coursesListRelationFilter
  }, "id" | "plan_code">

  export type study_plansOrderByWithAggregationInput = {
    id?: SortOrder
    plan_code?: SortOrder
    name_eng?: SortOrder
    name_th?: SortOrder
    _count?: study_plansCountOrderByAggregateInput
    _avg?: study_plansAvgOrderByAggregateInput
    _max?: study_plansMaxOrderByAggregateInput
    _min?: study_plansMinOrderByAggregateInput
    _sum?: study_plansSumOrderByAggregateInput
  }

  export type study_plansScalarWhereWithAggregatesInput = {
    AND?: study_plansScalarWhereWithAggregatesInput | study_plansScalarWhereWithAggregatesInput[]
    OR?: study_plansScalarWhereWithAggregatesInput[]
    NOT?: study_plansScalarWhereWithAggregatesInput | study_plansScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"study_plans"> | number
    plan_code?: StringWithAggregatesFilter<"study_plans"> | string
    name_eng?: StringWithAggregatesFilter<"study_plans"> | string
    name_th?: StringWithAggregatesFilter<"study_plans"> | string
  }

  export type course_offeringsWhereInput = {
    AND?: course_offeringsWhereInput | course_offeringsWhereInput[]
    OR?: course_offeringsWhereInput[]
    NOT?: course_offeringsWhereInput | course_offeringsWhereInput[]
    id?: IntFilter<"course_offerings"> | number
    semester_id?: IntFilter<"course_offerings"> | number
    course_id?: IntFilter<"course_offerings"> | number
    capacity?: IntFilter<"course_offerings"> | number
    semesters?: XOR<SemestersScalarRelationFilter, semestersWhereInput>
    courses?: XOR<CoursesScalarRelationFilter, coursesWhereInput>
    course_reservations?: Course_reservationsListRelationFilter
  }

  export type course_offeringsOrderByWithRelationInput = {
    id?: SortOrder
    semester_id?: SortOrder
    course_id?: SortOrder
    capacity?: SortOrder
    semesters?: semestersOrderByWithRelationInput
    courses?: coursesOrderByWithRelationInput
    course_reservations?: course_reservationsOrderByRelationAggregateInput
  }

  export type course_offeringsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    semester_id_course_id?: course_offeringsSemester_idCourse_idCompoundUniqueInput
    AND?: course_offeringsWhereInput | course_offeringsWhereInput[]
    OR?: course_offeringsWhereInput[]
    NOT?: course_offeringsWhereInput | course_offeringsWhereInput[]
    semester_id?: IntFilter<"course_offerings"> | number
    course_id?: IntFilter<"course_offerings"> | number
    capacity?: IntFilter<"course_offerings"> | number
    semesters?: XOR<SemestersScalarRelationFilter, semestersWhereInput>
    courses?: XOR<CoursesScalarRelationFilter, coursesWhereInput>
    course_reservations?: Course_reservationsListRelationFilter
  }, "id" | "semester_id_course_id">

  export type course_offeringsOrderByWithAggregationInput = {
    id?: SortOrder
    semester_id?: SortOrder
    course_id?: SortOrder
    capacity?: SortOrder
    _count?: course_offeringsCountOrderByAggregateInput
    _avg?: course_offeringsAvgOrderByAggregateInput
    _max?: course_offeringsMaxOrderByAggregateInput
    _min?: course_offeringsMinOrderByAggregateInput
    _sum?: course_offeringsSumOrderByAggregateInput
  }

  export type course_offeringsScalarWhereWithAggregatesInput = {
    AND?: course_offeringsScalarWhereWithAggregatesInput | course_offeringsScalarWhereWithAggregatesInput[]
    OR?: course_offeringsScalarWhereWithAggregatesInput[]
    NOT?: course_offeringsScalarWhereWithAggregatesInput | course_offeringsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"course_offerings"> | number
    semester_id?: IntWithAggregatesFilter<"course_offerings"> | number
    course_id?: IntWithAggregatesFilter<"course_offerings"> | number
    capacity?: IntWithAggregatesFilter<"course_offerings"> | number
  }

  export type course_reservationsWhereInput = {
    AND?: course_reservationsWhereInput | course_reservationsWhereInput[]
    OR?: course_reservationsWhereInput[]
    NOT?: course_reservationsWhereInput | course_reservationsWhereInput[]
    student_id?: StringFilter<"course_reservations"> | string
    course_offering_id?: IntFilter<"course_reservations"> | number
    reserved_at?: DateTimeFilter<"course_reservations"> | Date | string
    course_offerings?: XOR<Course_offeringsScalarRelationFilter, course_offeringsWhereInput>
    declared_plans?: XOR<Declared_plansScalarRelationFilter, declared_plansWhereInput>
  }

  export type course_reservationsOrderByWithRelationInput = {
    student_id?: SortOrder
    course_offering_id?: SortOrder
    reserved_at?: SortOrder
    course_offerings?: course_offeringsOrderByWithRelationInput
    declared_plans?: declared_plansOrderByWithRelationInput
    _relevance?: course_reservationsOrderByRelevanceInput
  }

  export type course_reservationsWhereUniqueInput = Prisma.AtLeast<{
    student_id_course_offering_id?: course_reservationsStudent_idCourse_offering_idCompoundUniqueInput
    AND?: course_reservationsWhereInput | course_reservationsWhereInput[]
    OR?: course_reservationsWhereInput[]
    NOT?: course_reservationsWhereInput | course_reservationsWhereInput[]
    student_id?: StringFilter<"course_reservations"> | string
    course_offering_id?: IntFilter<"course_reservations"> | number
    reserved_at?: DateTimeFilter<"course_reservations"> | Date | string
    course_offerings?: XOR<Course_offeringsScalarRelationFilter, course_offeringsWhereInput>
    declared_plans?: XOR<Declared_plansScalarRelationFilter, declared_plansWhereInput>
  }, "student_id_course_offering_id">

  export type course_reservationsOrderByWithAggregationInput = {
    student_id?: SortOrder
    course_offering_id?: SortOrder
    reserved_at?: SortOrder
    _count?: course_reservationsCountOrderByAggregateInput
    _avg?: course_reservationsAvgOrderByAggregateInput
    _max?: course_reservationsMaxOrderByAggregateInput
    _min?: course_reservationsMinOrderByAggregateInput
    _sum?: course_reservationsSumOrderByAggregateInput
  }

  export type course_reservationsScalarWhereWithAggregatesInput = {
    AND?: course_reservationsScalarWhereWithAggregatesInput | course_reservationsScalarWhereWithAggregatesInput[]
    OR?: course_reservationsScalarWhereWithAggregatesInput[]
    NOT?: course_reservationsScalarWhereWithAggregatesInput | course_reservationsScalarWhereWithAggregatesInput[]
    student_id?: StringWithAggregatesFilter<"course_reservations"> | string
    course_offering_id?: IntWithAggregatesFilter<"course_reservations"> | number
    reserved_at?: DateTimeWithAggregatesFilter<"course_reservations"> | Date | string
  }

  export type coursesWhereInput = {
    AND?: coursesWhereInput | coursesWhereInput[]
    OR?: coursesWhereInput[]
    NOT?: coursesWhereInput | coursesWhereInput[]
    id?: IntFilter<"courses"> | number
    code?: StringFilter<"courses"> | string
    title?: StringFilter<"courses"> | string
    credits?: IntFilter<"courses"> | number
    course_offerings?: Course_offeringsListRelationFilter
    plan_core_courses?: Plan_core_coursesListRelationFilter
  }

  export type coursesOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    title?: SortOrder
    credits?: SortOrder
    course_offerings?: course_offeringsOrderByRelationAggregateInput
    plan_core_courses?: plan_core_coursesOrderByRelationAggregateInput
    _relevance?: coursesOrderByRelevanceInput
  }

  export type coursesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: coursesWhereInput | coursesWhereInput[]
    OR?: coursesWhereInput[]
    NOT?: coursesWhereInput | coursesWhereInput[]
    title?: StringFilter<"courses"> | string
    credits?: IntFilter<"courses"> | number
    course_offerings?: Course_offeringsListRelationFilter
    plan_core_courses?: Plan_core_coursesListRelationFilter
  }, "id" | "code">

  export type coursesOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    title?: SortOrder
    credits?: SortOrder
    _count?: coursesCountOrderByAggregateInput
    _avg?: coursesAvgOrderByAggregateInput
    _max?: coursesMaxOrderByAggregateInput
    _min?: coursesMinOrderByAggregateInput
    _sum?: coursesSumOrderByAggregateInput
  }

  export type coursesScalarWhereWithAggregatesInput = {
    AND?: coursesScalarWhereWithAggregatesInput | coursesScalarWhereWithAggregatesInput[]
    OR?: coursesScalarWhereWithAggregatesInput[]
    NOT?: coursesScalarWhereWithAggregatesInput | coursesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"courses"> | number
    code?: StringWithAggregatesFilter<"courses"> | string
    title?: StringWithAggregatesFilter<"courses"> | string
    credits?: IntWithAggregatesFilter<"courses"> | number
  }

  export type plan_core_coursesWhereInput = {
    AND?: plan_core_coursesWhereInput | plan_core_coursesWhereInput[]
    OR?: plan_core_coursesWhereInput[]
    NOT?: plan_core_coursesWhereInput | plan_core_coursesWhereInput[]
    plan_id?: IntFilter<"plan_core_courses"> | number
    course_id?: IntFilter<"plan_core_courses"> | number
    study_plans?: XOR<Study_plansScalarRelationFilter, study_plansWhereInput>
    courses?: XOR<CoursesScalarRelationFilter, coursesWhereInput>
  }

  export type plan_core_coursesOrderByWithRelationInput = {
    plan_id?: SortOrder
    course_id?: SortOrder
    study_plans?: study_plansOrderByWithRelationInput
    courses?: coursesOrderByWithRelationInput
  }

  export type plan_core_coursesWhereUniqueInput = Prisma.AtLeast<{
    plan_id_course_id?: plan_core_coursesPlan_idCourse_idCompoundUniqueInput
    AND?: plan_core_coursesWhereInput | plan_core_coursesWhereInput[]
    OR?: plan_core_coursesWhereInput[]
    NOT?: plan_core_coursesWhereInput | plan_core_coursesWhereInput[]
    plan_id?: IntFilter<"plan_core_courses"> | number
    course_id?: IntFilter<"plan_core_courses"> | number
    study_plans?: XOR<Study_plansScalarRelationFilter, study_plansWhereInput>
    courses?: XOR<CoursesScalarRelationFilter, coursesWhereInput>
  }, "plan_id_course_id">

  export type plan_core_coursesOrderByWithAggregationInput = {
    plan_id?: SortOrder
    course_id?: SortOrder
    _count?: plan_core_coursesCountOrderByAggregateInput
    _avg?: plan_core_coursesAvgOrderByAggregateInput
    _max?: plan_core_coursesMaxOrderByAggregateInput
    _min?: plan_core_coursesMinOrderByAggregateInput
    _sum?: plan_core_coursesSumOrderByAggregateInput
  }

  export type plan_core_coursesScalarWhereWithAggregatesInput = {
    AND?: plan_core_coursesScalarWhereWithAggregatesInput | plan_core_coursesScalarWhereWithAggregatesInput[]
    OR?: plan_core_coursesScalarWhereWithAggregatesInput[]
    NOT?: plan_core_coursesScalarWhereWithAggregatesInput | plan_core_coursesScalarWhereWithAggregatesInput[]
    plan_id?: IntWithAggregatesFilter<"plan_core_courses"> | number
    course_id?: IntWithAggregatesFilter<"plan_core_courses"> | number
  }

  export type reservation_periodsWhereInput = {
    AND?: reservation_periodsWhereInput | reservation_periodsWhereInput[]
    OR?: reservation_periodsWhereInput[]
    NOT?: reservation_periodsWhereInput | reservation_periodsWhereInput[]
    id?: IntFilter<"reservation_periods"> | number
    semester_id?: IntFilter<"reservation_periods"> | number
    start_datetime?: DateTimeFilter<"reservation_periods"> | Date | string
    end_datetime?: DateTimeFilter<"reservation_periods"> | Date | string
    cumulative_credit_limit?: IntFilter<"reservation_periods"> | number
    is_active?: BoolFilter<"reservation_periods"> | boolean
    semesters?: XOR<SemestersScalarRelationFilter, semestersWhereInput>
  }

  export type reservation_periodsOrderByWithRelationInput = {
    id?: SortOrder
    semester_id?: SortOrder
    start_datetime?: SortOrder
    end_datetime?: SortOrder
    cumulative_credit_limit?: SortOrder
    is_active?: SortOrder
    semesters?: semestersOrderByWithRelationInput
  }

  export type reservation_periodsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: reservation_periodsWhereInput | reservation_periodsWhereInput[]
    OR?: reservation_periodsWhereInput[]
    NOT?: reservation_periodsWhereInput | reservation_periodsWhereInput[]
    semester_id?: IntFilter<"reservation_periods"> | number
    start_datetime?: DateTimeFilter<"reservation_periods"> | Date | string
    end_datetime?: DateTimeFilter<"reservation_periods"> | Date | string
    cumulative_credit_limit?: IntFilter<"reservation_periods"> | number
    is_active?: BoolFilter<"reservation_periods"> | boolean
    semesters?: XOR<SemestersScalarRelationFilter, semestersWhereInput>
  }, "id">

  export type reservation_periodsOrderByWithAggregationInput = {
    id?: SortOrder
    semester_id?: SortOrder
    start_datetime?: SortOrder
    end_datetime?: SortOrder
    cumulative_credit_limit?: SortOrder
    is_active?: SortOrder
    _count?: reservation_periodsCountOrderByAggregateInput
    _avg?: reservation_periodsAvgOrderByAggregateInput
    _max?: reservation_periodsMaxOrderByAggregateInput
    _min?: reservation_periodsMinOrderByAggregateInput
    _sum?: reservation_periodsSumOrderByAggregateInput
  }

  export type reservation_periodsScalarWhereWithAggregatesInput = {
    AND?: reservation_periodsScalarWhereWithAggregatesInput | reservation_periodsScalarWhereWithAggregatesInput[]
    OR?: reservation_periodsScalarWhereWithAggregatesInput[]
    NOT?: reservation_periodsScalarWhereWithAggregatesInput | reservation_periodsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"reservation_periods"> | number
    semester_id?: IntWithAggregatesFilter<"reservation_periods"> | number
    start_datetime?: DateTimeWithAggregatesFilter<"reservation_periods"> | Date | string
    end_datetime?: DateTimeWithAggregatesFilter<"reservation_periods"> | Date | string
    cumulative_credit_limit?: IntWithAggregatesFilter<"reservation_periods"> | number
    is_active?: BoolWithAggregatesFilter<"reservation_periods"> | boolean
  }

  export type semestersWhereInput = {
    AND?: semestersWhereInput | semestersWhereInput[]
    OR?: semestersWhereInput[]
    NOT?: semestersWhereInput | semestersWhereInput[]
    id?: IntFilter<"semesters"> | number
    name?: StringFilter<"semesters"> | string
    start_date?: DateTimeFilter<"semesters"> | Date | string
    end_date?: DateTimeFilter<"semesters"> | Date | string
    course_offerings?: Course_offeringsListRelationFilter
    reservation_periods?: Reservation_periodsListRelationFilter
  }

  export type semestersOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
    course_offerings?: course_offeringsOrderByRelationAggregateInput
    reservation_periods?: reservation_periodsOrderByRelationAggregateInput
    _relevance?: semestersOrderByRelevanceInput
  }

  export type semestersWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: semestersWhereInput | semestersWhereInput[]
    OR?: semestersWhereInput[]
    NOT?: semestersWhereInput | semestersWhereInput[]
    start_date?: DateTimeFilter<"semesters"> | Date | string
    end_date?: DateTimeFilter<"semesters"> | Date | string
    course_offerings?: Course_offeringsListRelationFilter
    reservation_periods?: Reservation_periodsListRelationFilter
  }, "id" | "name">

  export type semestersOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
    _count?: semestersCountOrderByAggregateInput
    _avg?: semestersAvgOrderByAggregateInput
    _max?: semestersMaxOrderByAggregateInput
    _min?: semestersMinOrderByAggregateInput
    _sum?: semestersSumOrderByAggregateInput
  }

  export type semestersScalarWhereWithAggregatesInput = {
    AND?: semestersScalarWhereWithAggregatesInput | semestersScalarWhereWithAggregatesInput[]
    OR?: semestersScalarWhereWithAggregatesInput[]
    NOT?: semestersScalarWhereWithAggregatesInput | semestersScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"semesters"> | number
    name?: StringWithAggregatesFilter<"semesters"> | string
    start_date?: DateTimeWithAggregatesFilter<"semesters"> | Date | string
    end_date?: DateTimeWithAggregatesFilter<"semesters"> | Date | string
  }

  export type declared_plansCreateInput = {
    student_id: string
    status?: $Enums.declared_plans_status
    created_at?: Date | string
    updated_at?: Date | string
    course_reservations?: course_reservationsCreateNestedManyWithoutDeclared_plansInput
    study_plans?: study_plansCreateNestedOneWithoutDeclared_plansInput
  }

  export type declared_plansUncheckedCreateInput = {
    student_id: string
    plan_id?: number | null
    status?: $Enums.declared_plans_status
    created_at?: Date | string
    updated_at?: Date | string
    course_reservations?: course_reservationsUncheckedCreateNestedManyWithoutDeclared_plansInput
  }

  export type declared_plansUpdateInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    status?: Enumdeclared_plans_statusFieldUpdateOperationsInput | $Enums.declared_plans_status
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    course_reservations?: course_reservationsUpdateManyWithoutDeclared_plansNestedInput
    study_plans?: study_plansUpdateOneWithoutDeclared_plansNestedInput
  }

  export type declared_plansUncheckedUpdateInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    plan_id?: NullableIntFieldUpdateOperationsInput | number | null
    status?: Enumdeclared_plans_statusFieldUpdateOperationsInput | $Enums.declared_plans_status
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    course_reservations?: course_reservationsUncheckedUpdateManyWithoutDeclared_plansNestedInput
  }

  export type declared_plansCreateManyInput = {
    student_id: string
    plan_id?: number | null
    status?: $Enums.declared_plans_status
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type declared_plansUpdateManyMutationInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    status?: Enumdeclared_plans_statusFieldUpdateOperationsInput | $Enums.declared_plans_status
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type declared_plansUncheckedUpdateManyInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    plan_id?: NullableIntFieldUpdateOperationsInput | number | null
    status?: Enumdeclared_plans_statusFieldUpdateOperationsInput | $Enums.declared_plans_status
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type study_plansCreateInput = {
    plan_code: string
    name_eng: string
    name_th: string
    declared_plans?: declared_plansCreateNestedManyWithoutStudy_plansInput
    plan_core_courses?: plan_core_coursesCreateNestedManyWithoutStudy_plansInput
  }

  export type study_plansUncheckedCreateInput = {
    id?: number
    plan_code: string
    name_eng: string
    name_th: string
    declared_plans?: declared_plansUncheckedCreateNestedManyWithoutStudy_plansInput
    plan_core_courses?: plan_core_coursesUncheckedCreateNestedManyWithoutStudy_plansInput
  }

  export type study_plansUpdateInput = {
    plan_code?: StringFieldUpdateOperationsInput | string
    name_eng?: StringFieldUpdateOperationsInput | string
    name_th?: StringFieldUpdateOperationsInput | string
    declared_plans?: declared_plansUpdateManyWithoutStudy_plansNestedInput
    plan_core_courses?: plan_core_coursesUpdateManyWithoutStudy_plansNestedInput
  }

  export type study_plansUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    plan_code?: StringFieldUpdateOperationsInput | string
    name_eng?: StringFieldUpdateOperationsInput | string
    name_th?: StringFieldUpdateOperationsInput | string
    declared_plans?: declared_plansUncheckedUpdateManyWithoutStudy_plansNestedInput
    plan_core_courses?: plan_core_coursesUncheckedUpdateManyWithoutStudy_plansNestedInput
  }

  export type study_plansCreateManyInput = {
    id?: number
    plan_code: string
    name_eng: string
    name_th: string
  }

  export type study_plansUpdateManyMutationInput = {
    plan_code?: StringFieldUpdateOperationsInput | string
    name_eng?: StringFieldUpdateOperationsInput | string
    name_th?: StringFieldUpdateOperationsInput | string
  }

  export type study_plansUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    plan_code?: StringFieldUpdateOperationsInput | string
    name_eng?: StringFieldUpdateOperationsInput | string
    name_th?: StringFieldUpdateOperationsInput | string
  }

  export type course_offeringsCreateInput = {
    capacity: number
    semesters: semestersCreateNestedOneWithoutCourse_offeringsInput
    courses: coursesCreateNestedOneWithoutCourse_offeringsInput
    course_reservations?: course_reservationsCreateNestedManyWithoutCourse_offeringsInput
  }

  export type course_offeringsUncheckedCreateInput = {
    id?: number
    semester_id: number
    course_id: number
    capacity: number
    course_reservations?: course_reservationsUncheckedCreateNestedManyWithoutCourse_offeringsInput
  }

  export type course_offeringsUpdateInput = {
    capacity?: IntFieldUpdateOperationsInput | number
    semesters?: semestersUpdateOneRequiredWithoutCourse_offeringsNestedInput
    courses?: coursesUpdateOneRequiredWithoutCourse_offeringsNestedInput
    course_reservations?: course_reservationsUpdateManyWithoutCourse_offeringsNestedInput
  }

  export type course_offeringsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    semester_id?: IntFieldUpdateOperationsInput | number
    course_id?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    course_reservations?: course_reservationsUncheckedUpdateManyWithoutCourse_offeringsNestedInput
  }

  export type course_offeringsCreateManyInput = {
    id?: number
    semester_id: number
    course_id: number
    capacity: number
  }

  export type course_offeringsUpdateManyMutationInput = {
    capacity?: IntFieldUpdateOperationsInput | number
  }

  export type course_offeringsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    semester_id?: IntFieldUpdateOperationsInput | number
    course_id?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
  }

  export type course_reservationsCreateInput = {
    reserved_at?: Date | string
    course_offerings: course_offeringsCreateNestedOneWithoutCourse_reservationsInput
    declared_plans: declared_plansCreateNestedOneWithoutCourse_reservationsInput
  }

  export type course_reservationsUncheckedCreateInput = {
    student_id: string
    course_offering_id: number
    reserved_at?: Date | string
  }

  export type course_reservationsUpdateInput = {
    reserved_at?: DateTimeFieldUpdateOperationsInput | Date | string
    course_offerings?: course_offeringsUpdateOneRequiredWithoutCourse_reservationsNestedInput
    declared_plans?: declared_plansUpdateOneRequiredWithoutCourse_reservationsNestedInput
  }

  export type course_reservationsUncheckedUpdateInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    course_offering_id?: IntFieldUpdateOperationsInput | number
    reserved_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type course_reservationsCreateManyInput = {
    student_id: string
    course_offering_id: number
    reserved_at?: Date | string
  }

  export type course_reservationsUpdateManyMutationInput = {
    reserved_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type course_reservationsUncheckedUpdateManyInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    course_offering_id?: IntFieldUpdateOperationsInput | number
    reserved_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type coursesCreateInput = {
    code: string
    title: string
    credits: number
    course_offerings?: course_offeringsCreateNestedManyWithoutCoursesInput
    plan_core_courses?: plan_core_coursesCreateNestedManyWithoutCoursesInput
  }

  export type coursesUncheckedCreateInput = {
    id?: number
    code: string
    title: string
    credits: number
    course_offerings?: course_offeringsUncheckedCreateNestedManyWithoutCoursesInput
    plan_core_courses?: plan_core_coursesUncheckedCreateNestedManyWithoutCoursesInput
  }

  export type coursesUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
    course_offerings?: course_offeringsUpdateManyWithoutCoursesNestedInput
    plan_core_courses?: plan_core_coursesUpdateManyWithoutCoursesNestedInput
  }

  export type coursesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
    course_offerings?: course_offeringsUncheckedUpdateManyWithoutCoursesNestedInput
    plan_core_courses?: plan_core_coursesUncheckedUpdateManyWithoutCoursesNestedInput
  }

  export type coursesCreateManyInput = {
    id?: number
    code: string
    title: string
    credits: number
  }

  export type coursesUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
  }

  export type coursesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
  }

  export type plan_core_coursesCreateInput = {
    study_plans: study_plansCreateNestedOneWithoutPlan_core_coursesInput
    courses: coursesCreateNestedOneWithoutPlan_core_coursesInput
  }

  export type plan_core_coursesUncheckedCreateInput = {
    plan_id: number
    course_id: number
  }

  export type plan_core_coursesUpdateInput = {
    study_plans?: study_plansUpdateOneRequiredWithoutPlan_core_coursesNestedInput
    courses?: coursesUpdateOneRequiredWithoutPlan_core_coursesNestedInput
  }

  export type plan_core_coursesUncheckedUpdateInput = {
    plan_id?: IntFieldUpdateOperationsInput | number
    course_id?: IntFieldUpdateOperationsInput | number
  }

  export type plan_core_coursesCreateManyInput = {
    plan_id: number
    course_id: number
  }

  export type plan_core_coursesUpdateManyMutationInput = {

  }

  export type plan_core_coursesUncheckedUpdateManyInput = {
    plan_id?: IntFieldUpdateOperationsInput | number
    course_id?: IntFieldUpdateOperationsInput | number
  }

  export type reservation_periodsCreateInput = {
    start_datetime: Date | string
    end_datetime: Date | string
    cumulative_credit_limit: number
    is_active?: boolean
    semesters: semestersCreateNestedOneWithoutReservation_periodsInput
  }

  export type reservation_periodsUncheckedCreateInput = {
    id?: number
    semester_id: number
    start_datetime: Date | string
    end_datetime: Date | string
    cumulative_credit_limit: number
    is_active?: boolean
  }

  export type reservation_periodsUpdateInput = {
    start_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    end_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    cumulative_credit_limit?: IntFieldUpdateOperationsInput | number
    is_active?: BoolFieldUpdateOperationsInput | boolean
    semesters?: semestersUpdateOneRequiredWithoutReservation_periodsNestedInput
  }

  export type reservation_periodsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    semester_id?: IntFieldUpdateOperationsInput | number
    start_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    end_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    cumulative_credit_limit?: IntFieldUpdateOperationsInput | number
    is_active?: BoolFieldUpdateOperationsInput | boolean
  }

  export type reservation_periodsCreateManyInput = {
    id?: number
    semester_id: number
    start_datetime: Date | string
    end_datetime: Date | string
    cumulative_credit_limit: number
    is_active?: boolean
  }

  export type reservation_periodsUpdateManyMutationInput = {
    start_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    end_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    cumulative_credit_limit?: IntFieldUpdateOperationsInput | number
    is_active?: BoolFieldUpdateOperationsInput | boolean
  }

  export type reservation_periodsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    semester_id?: IntFieldUpdateOperationsInput | number
    start_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    end_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    cumulative_credit_limit?: IntFieldUpdateOperationsInput | number
    is_active?: BoolFieldUpdateOperationsInput | boolean
  }

  export type semestersCreateInput = {
    name: string
    start_date: Date | string
    end_date: Date | string
    course_offerings?: course_offeringsCreateNestedManyWithoutSemestersInput
    reservation_periods?: reservation_periodsCreateNestedManyWithoutSemestersInput
  }

  export type semestersUncheckedCreateInput = {
    id?: number
    name: string
    start_date: Date | string
    end_date: Date | string
    course_offerings?: course_offeringsUncheckedCreateNestedManyWithoutSemestersInput
    reservation_periods?: reservation_periodsUncheckedCreateNestedManyWithoutSemestersInput
  }

  export type semestersUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    course_offerings?: course_offeringsUpdateManyWithoutSemestersNestedInput
    reservation_periods?: reservation_periodsUpdateManyWithoutSemestersNestedInput
  }

  export type semestersUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    course_offerings?: course_offeringsUncheckedUpdateManyWithoutSemestersNestedInput
    reservation_periods?: reservation_periodsUncheckedUpdateManyWithoutSemestersNestedInput
  }

  export type semestersCreateManyInput = {
    id?: number
    name: string
    start_date: Date | string
    end_date: Date | string
  }

  export type semestersUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type semestersUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type Enumdeclared_plans_statusFilter<$PrismaModel = never> = {
    equals?: $Enums.declared_plans_status | Enumdeclared_plans_statusFieldRefInput<$PrismaModel>
    in?: $Enums.declared_plans_status[]
    notIn?: $Enums.declared_plans_status[]
    not?: NestedEnumdeclared_plans_statusFilter<$PrismaModel> | $Enums.declared_plans_status
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type Course_reservationsListRelationFilter = {
    every?: course_reservationsWhereInput
    some?: course_reservationsWhereInput
    none?: course_reservationsWhereInput
  }

  export type Study_plansNullableScalarRelationFilter = {
    is?: study_plansWhereInput | null
    isNot?: study_plansWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type course_reservationsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type declared_plansOrderByRelevanceInput = {
    fields: declared_plansOrderByRelevanceFieldEnum | declared_plansOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type declared_plansCountOrderByAggregateInput = {
    student_id?: SortOrder
    plan_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type declared_plansAvgOrderByAggregateInput = {
    plan_id?: SortOrder
  }

  export type declared_plansMaxOrderByAggregateInput = {
    student_id?: SortOrder
    plan_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type declared_plansMinOrderByAggregateInput = {
    student_id?: SortOrder
    plan_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type declared_plansSumOrderByAggregateInput = {
    plan_id?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type Enumdeclared_plans_statusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.declared_plans_status | Enumdeclared_plans_statusFieldRefInput<$PrismaModel>
    in?: $Enums.declared_plans_status[]
    notIn?: $Enums.declared_plans_status[]
    not?: NestedEnumdeclared_plans_statusWithAggregatesFilter<$PrismaModel> | $Enums.declared_plans_status
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumdeclared_plans_statusFilter<$PrismaModel>
    _max?: NestedEnumdeclared_plans_statusFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type Declared_plansListRelationFilter = {
    every?: declared_plansWhereInput
    some?: declared_plansWhereInput
    none?: declared_plansWhereInput
  }

  export type Plan_core_coursesListRelationFilter = {
    every?: plan_core_coursesWhereInput
    some?: plan_core_coursesWhereInput
    none?: plan_core_coursesWhereInput
  }

  export type declared_plansOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type plan_core_coursesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type study_plansOrderByRelevanceInput = {
    fields: study_plansOrderByRelevanceFieldEnum | study_plansOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type study_plansCountOrderByAggregateInput = {
    id?: SortOrder
    plan_code?: SortOrder
    name_eng?: SortOrder
    name_th?: SortOrder
  }

  export type study_plansAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type study_plansMaxOrderByAggregateInput = {
    id?: SortOrder
    plan_code?: SortOrder
    name_eng?: SortOrder
    name_th?: SortOrder
  }

  export type study_plansMinOrderByAggregateInput = {
    id?: SortOrder
    plan_code?: SortOrder
    name_eng?: SortOrder
    name_th?: SortOrder
  }

  export type study_plansSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type SemestersScalarRelationFilter = {
    is?: semestersWhereInput
    isNot?: semestersWhereInput
  }

  export type CoursesScalarRelationFilter = {
    is?: coursesWhereInput
    isNot?: coursesWhereInput
  }

  export type course_offeringsSemester_idCourse_idCompoundUniqueInput = {
    semester_id: number
    course_id: number
  }

  export type course_offeringsCountOrderByAggregateInput = {
    id?: SortOrder
    semester_id?: SortOrder
    course_id?: SortOrder
    capacity?: SortOrder
  }

  export type course_offeringsAvgOrderByAggregateInput = {
    id?: SortOrder
    semester_id?: SortOrder
    course_id?: SortOrder
    capacity?: SortOrder
  }

  export type course_offeringsMaxOrderByAggregateInput = {
    id?: SortOrder
    semester_id?: SortOrder
    course_id?: SortOrder
    capacity?: SortOrder
  }

  export type course_offeringsMinOrderByAggregateInput = {
    id?: SortOrder
    semester_id?: SortOrder
    course_id?: SortOrder
    capacity?: SortOrder
  }

  export type course_offeringsSumOrderByAggregateInput = {
    id?: SortOrder
    semester_id?: SortOrder
    course_id?: SortOrder
    capacity?: SortOrder
  }

  export type Course_offeringsScalarRelationFilter = {
    is?: course_offeringsWhereInput
    isNot?: course_offeringsWhereInput
  }

  export type Declared_plansScalarRelationFilter = {
    is?: declared_plansWhereInput
    isNot?: declared_plansWhereInput
  }

  export type course_reservationsOrderByRelevanceInput = {
    fields: course_reservationsOrderByRelevanceFieldEnum | course_reservationsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type course_reservationsStudent_idCourse_offering_idCompoundUniqueInput = {
    student_id: string
    course_offering_id: number
  }

  export type course_reservationsCountOrderByAggregateInput = {
    student_id?: SortOrder
    course_offering_id?: SortOrder
    reserved_at?: SortOrder
  }

  export type course_reservationsAvgOrderByAggregateInput = {
    course_offering_id?: SortOrder
  }

  export type course_reservationsMaxOrderByAggregateInput = {
    student_id?: SortOrder
    course_offering_id?: SortOrder
    reserved_at?: SortOrder
  }

  export type course_reservationsMinOrderByAggregateInput = {
    student_id?: SortOrder
    course_offering_id?: SortOrder
    reserved_at?: SortOrder
  }

  export type course_reservationsSumOrderByAggregateInput = {
    course_offering_id?: SortOrder
  }

  export type Course_offeringsListRelationFilter = {
    every?: course_offeringsWhereInput
    some?: course_offeringsWhereInput
    none?: course_offeringsWhereInput
  }

  export type course_offeringsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type coursesOrderByRelevanceInput = {
    fields: coursesOrderByRelevanceFieldEnum | coursesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type coursesCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    title?: SortOrder
    credits?: SortOrder
  }

  export type coursesAvgOrderByAggregateInput = {
    id?: SortOrder
    credits?: SortOrder
  }

  export type coursesMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    title?: SortOrder
    credits?: SortOrder
  }

  export type coursesMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    title?: SortOrder
    credits?: SortOrder
  }

  export type coursesSumOrderByAggregateInput = {
    id?: SortOrder
    credits?: SortOrder
  }

  export type Study_plansScalarRelationFilter = {
    is?: study_plansWhereInput
    isNot?: study_plansWhereInput
  }

  export type plan_core_coursesPlan_idCourse_idCompoundUniqueInput = {
    plan_id: number
    course_id: number
  }

  export type plan_core_coursesCountOrderByAggregateInput = {
    plan_id?: SortOrder
    course_id?: SortOrder
  }

  export type plan_core_coursesAvgOrderByAggregateInput = {
    plan_id?: SortOrder
    course_id?: SortOrder
  }

  export type plan_core_coursesMaxOrderByAggregateInput = {
    plan_id?: SortOrder
    course_id?: SortOrder
  }

  export type plan_core_coursesMinOrderByAggregateInput = {
    plan_id?: SortOrder
    course_id?: SortOrder
  }

  export type plan_core_coursesSumOrderByAggregateInput = {
    plan_id?: SortOrder
    course_id?: SortOrder
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type reservation_periodsCountOrderByAggregateInput = {
    id?: SortOrder
    semester_id?: SortOrder
    start_datetime?: SortOrder
    end_datetime?: SortOrder
    cumulative_credit_limit?: SortOrder
    is_active?: SortOrder
  }

  export type reservation_periodsAvgOrderByAggregateInput = {
    id?: SortOrder
    semester_id?: SortOrder
    cumulative_credit_limit?: SortOrder
  }

  export type reservation_periodsMaxOrderByAggregateInput = {
    id?: SortOrder
    semester_id?: SortOrder
    start_datetime?: SortOrder
    end_datetime?: SortOrder
    cumulative_credit_limit?: SortOrder
    is_active?: SortOrder
  }

  export type reservation_periodsMinOrderByAggregateInput = {
    id?: SortOrder
    semester_id?: SortOrder
    start_datetime?: SortOrder
    end_datetime?: SortOrder
    cumulative_credit_limit?: SortOrder
    is_active?: SortOrder
  }

  export type reservation_periodsSumOrderByAggregateInput = {
    id?: SortOrder
    semester_id?: SortOrder
    cumulative_credit_limit?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type Reservation_periodsListRelationFilter = {
    every?: reservation_periodsWhereInput
    some?: reservation_periodsWhereInput
    none?: reservation_periodsWhereInput
  }

  export type reservation_periodsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type semestersOrderByRelevanceInput = {
    fields: semestersOrderByRelevanceFieldEnum | semestersOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type semestersCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
  }

  export type semestersAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type semestersMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
  }

  export type semestersMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
  }

  export type semestersSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type course_reservationsCreateNestedManyWithoutDeclared_plansInput = {
    create?: XOR<course_reservationsCreateWithoutDeclared_plansInput, course_reservationsUncheckedCreateWithoutDeclared_plansInput> | course_reservationsCreateWithoutDeclared_plansInput[] | course_reservationsUncheckedCreateWithoutDeclared_plansInput[]
    connectOrCreate?: course_reservationsCreateOrConnectWithoutDeclared_plansInput | course_reservationsCreateOrConnectWithoutDeclared_plansInput[]
    createMany?: course_reservationsCreateManyDeclared_plansInputEnvelope
    connect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
  }

  export type study_plansCreateNestedOneWithoutDeclared_plansInput = {
    create?: XOR<study_plansCreateWithoutDeclared_plansInput, study_plansUncheckedCreateWithoutDeclared_plansInput>
    connectOrCreate?: study_plansCreateOrConnectWithoutDeclared_plansInput
    connect?: study_plansWhereUniqueInput
  }

  export type course_reservationsUncheckedCreateNestedManyWithoutDeclared_plansInput = {
    create?: XOR<course_reservationsCreateWithoutDeclared_plansInput, course_reservationsUncheckedCreateWithoutDeclared_plansInput> | course_reservationsCreateWithoutDeclared_plansInput[] | course_reservationsUncheckedCreateWithoutDeclared_plansInput[]
    connectOrCreate?: course_reservationsCreateOrConnectWithoutDeclared_plansInput | course_reservationsCreateOrConnectWithoutDeclared_plansInput[]
    createMany?: course_reservationsCreateManyDeclared_plansInputEnvelope
    connect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type Enumdeclared_plans_statusFieldUpdateOperationsInput = {
    set?: $Enums.declared_plans_status
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type course_reservationsUpdateManyWithoutDeclared_plansNestedInput = {
    create?: XOR<course_reservationsCreateWithoutDeclared_plansInput, course_reservationsUncheckedCreateWithoutDeclared_plansInput> | course_reservationsCreateWithoutDeclared_plansInput[] | course_reservationsUncheckedCreateWithoutDeclared_plansInput[]
    connectOrCreate?: course_reservationsCreateOrConnectWithoutDeclared_plansInput | course_reservationsCreateOrConnectWithoutDeclared_plansInput[]
    upsert?: course_reservationsUpsertWithWhereUniqueWithoutDeclared_plansInput | course_reservationsUpsertWithWhereUniqueWithoutDeclared_plansInput[]
    createMany?: course_reservationsCreateManyDeclared_plansInputEnvelope
    set?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    disconnect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    delete?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    connect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    update?: course_reservationsUpdateWithWhereUniqueWithoutDeclared_plansInput | course_reservationsUpdateWithWhereUniqueWithoutDeclared_plansInput[]
    updateMany?: course_reservationsUpdateManyWithWhereWithoutDeclared_plansInput | course_reservationsUpdateManyWithWhereWithoutDeclared_plansInput[]
    deleteMany?: course_reservationsScalarWhereInput | course_reservationsScalarWhereInput[]
  }

  export type study_plansUpdateOneWithoutDeclared_plansNestedInput = {
    create?: XOR<study_plansCreateWithoutDeclared_plansInput, study_plansUncheckedCreateWithoutDeclared_plansInput>
    connectOrCreate?: study_plansCreateOrConnectWithoutDeclared_plansInput
    upsert?: study_plansUpsertWithoutDeclared_plansInput
    disconnect?: study_plansWhereInput | boolean
    delete?: study_plansWhereInput | boolean
    connect?: study_plansWhereUniqueInput
    update?: XOR<XOR<study_plansUpdateToOneWithWhereWithoutDeclared_plansInput, study_plansUpdateWithoutDeclared_plansInput>, study_plansUncheckedUpdateWithoutDeclared_plansInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type course_reservationsUncheckedUpdateManyWithoutDeclared_plansNestedInput = {
    create?: XOR<course_reservationsCreateWithoutDeclared_plansInput, course_reservationsUncheckedCreateWithoutDeclared_plansInput> | course_reservationsCreateWithoutDeclared_plansInput[] | course_reservationsUncheckedCreateWithoutDeclared_plansInput[]
    connectOrCreate?: course_reservationsCreateOrConnectWithoutDeclared_plansInput | course_reservationsCreateOrConnectWithoutDeclared_plansInput[]
    upsert?: course_reservationsUpsertWithWhereUniqueWithoutDeclared_plansInput | course_reservationsUpsertWithWhereUniqueWithoutDeclared_plansInput[]
    createMany?: course_reservationsCreateManyDeclared_plansInputEnvelope
    set?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    disconnect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    delete?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    connect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    update?: course_reservationsUpdateWithWhereUniqueWithoutDeclared_plansInput | course_reservationsUpdateWithWhereUniqueWithoutDeclared_plansInput[]
    updateMany?: course_reservationsUpdateManyWithWhereWithoutDeclared_plansInput | course_reservationsUpdateManyWithWhereWithoutDeclared_plansInput[]
    deleteMany?: course_reservationsScalarWhereInput | course_reservationsScalarWhereInput[]
  }

  export type declared_plansCreateNestedManyWithoutStudy_plansInput = {
    create?: XOR<declared_plansCreateWithoutStudy_plansInput, declared_plansUncheckedCreateWithoutStudy_plansInput> | declared_plansCreateWithoutStudy_plansInput[] | declared_plansUncheckedCreateWithoutStudy_plansInput[]
    connectOrCreate?: declared_plansCreateOrConnectWithoutStudy_plansInput | declared_plansCreateOrConnectWithoutStudy_plansInput[]
    createMany?: declared_plansCreateManyStudy_plansInputEnvelope
    connect?: declared_plansWhereUniqueInput | declared_plansWhereUniqueInput[]
  }

  export type plan_core_coursesCreateNestedManyWithoutStudy_plansInput = {
    create?: XOR<plan_core_coursesCreateWithoutStudy_plansInput, plan_core_coursesUncheckedCreateWithoutStudy_plansInput> | plan_core_coursesCreateWithoutStudy_plansInput[] | plan_core_coursesUncheckedCreateWithoutStudy_plansInput[]
    connectOrCreate?: plan_core_coursesCreateOrConnectWithoutStudy_plansInput | plan_core_coursesCreateOrConnectWithoutStudy_plansInput[]
    createMany?: plan_core_coursesCreateManyStudy_plansInputEnvelope
    connect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
  }

  export type declared_plansUncheckedCreateNestedManyWithoutStudy_plansInput = {
    create?: XOR<declared_plansCreateWithoutStudy_plansInput, declared_plansUncheckedCreateWithoutStudy_plansInput> | declared_plansCreateWithoutStudy_plansInput[] | declared_plansUncheckedCreateWithoutStudy_plansInput[]
    connectOrCreate?: declared_plansCreateOrConnectWithoutStudy_plansInput | declared_plansCreateOrConnectWithoutStudy_plansInput[]
    createMany?: declared_plansCreateManyStudy_plansInputEnvelope
    connect?: declared_plansWhereUniqueInput | declared_plansWhereUniqueInput[]
  }

  export type plan_core_coursesUncheckedCreateNestedManyWithoutStudy_plansInput = {
    create?: XOR<plan_core_coursesCreateWithoutStudy_plansInput, plan_core_coursesUncheckedCreateWithoutStudy_plansInput> | plan_core_coursesCreateWithoutStudy_plansInput[] | plan_core_coursesUncheckedCreateWithoutStudy_plansInput[]
    connectOrCreate?: plan_core_coursesCreateOrConnectWithoutStudy_plansInput | plan_core_coursesCreateOrConnectWithoutStudy_plansInput[]
    createMany?: plan_core_coursesCreateManyStudy_plansInputEnvelope
    connect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
  }

  export type declared_plansUpdateManyWithoutStudy_plansNestedInput = {
    create?: XOR<declared_plansCreateWithoutStudy_plansInput, declared_plansUncheckedCreateWithoutStudy_plansInput> | declared_plansCreateWithoutStudy_plansInput[] | declared_plansUncheckedCreateWithoutStudy_plansInput[]
    connectOrCreate?: declared_plansCreateOrConnectWithoutStudy_plansInput | declared_plansCreateOrConnectWithoutStudy_plansInput[]
    upsert?: declared_plansUpsertWithWhereUniqueWithoutStudy_plansInput | declared_plansUpsertWithWhereUniqueWithoutStudy_plansInput[]
    createMany?: declared_plansCreateManyStudy_plansInputEnvelope
    set?: declared_plansWhereUniqueInput | declared_plansWhereUniqueInput[]
    disconnect?: declared_plansWhereUniqueInput | declared_plansWhereUniqueInput[]
    delete?: declared_plansWhereUniqueInput | declared_plansWhereUniqueInput[]
    connect?: declared_plansWhereUniqueInput | declared_plansWhereUniqueInput[]
    update?: declared_plansUpdateWithWhereUniqueWithoutStudy_plansInput | declared_plansUpdateWithWhereUniqueWithoutStudy_plansInput[]
    updateMany?: declared_plansUpdateManyWithWhereWithoutStudy_plansInput | declared_plansUpdateManyWithWhereWithoutStudy_plansInput[]
    deleteMany?: declared_plansScalarWhereInput | declared_plansScalarWhereInput[]
  }

  export type plan_core_coursesUpdateManyWithoutStudy_plansNestedInput = {
    create?: XOR<plan_core_coursesCreateWithoutStudy_plansInput, plan_core_coursesUncheckedCreateWithoutStudy_plansInput> | plan_core_coursesCreateWithoutStudy_plansInput[] | plan_core_coursesUncheckedCreateWithoutStudy_plansInput[]
    connectOrCreate?: plan_core_coursesCreateOrConnectWithoutStudy_plansInput | plan_core_coursesCreateOrConnectWithoutStudy_plansInput[]
    upsert?: plan_core_coursesUpsertWithWhereUniqueWithoutStudy_plansInput | plan_core_coursesUpsertWithWhereUniqueWithoutStudy_plansInput[]
    createMany?: plan_core_coursesCreateManyStudy_plansInputEnvelope
    set?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    disconnect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    delete?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    connect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    update?: plan_core_coursesUpdateWithWhereUniqueWithoutStudy_plansInput | plan_core_coursesUpdateWithWhereUniqueWithoutStudy_plansInput[]
    updateMany?: plan_core_coursesUpdateManyWithWhereWithoutStudy_plansInput | plan_core_coursesUpdateManyWithWhereWithoutStudy_plansInput[]
    deleteMany?: plan_core_coursesScalarWhereInput | plan_core_coursesScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type declared_plansUncheckedUpdateManyWithoutStudy_plansNestedInput = {
    create?: XOR<declared_plansCreateWithoutStudy_plansInput, declared_plansUncheckedCreateWithoutStudy_plansInput> | declared_plansCreateWithoutStudy_plansInput[] | declared_plansUncheckedCreateWithoutStudy_plansInput[]
    connectOrCreate?: declared_plansCreateOrConnectWithoutStudy_plansInput | declared_plansCreateOrConnectWithoutStudy_plansInput[]
    upsert?: declared_plansUpsertWithWhereUniqueWithoutStudy_plansInput | declared_plansUpsertWithWhereUniqueWithoutStudy_plansInput[]
    createMany?: declared_plansCreateManyStudy_plansInputEnvelope
    set?: declared_plansWhereUniqueInput | declared_plansWhereUniqueInput[]
    disconnect?: declared_plansWhereUniqueInput | declared_plansWhereUniqueInput[]
    delete?: declared_plansWhereUniqueInput | declared_plansWhereUniqueInput[]
    connect?: declared_plansWhereUniqueInput | declared_plansWhereUniqueInput[]
    update?: declared_plansUpdateWithWhereUniqueWithoutStudy_plansInput | declared_plansUpdateWithWhereUniqueWithoutStudy_plansInput[]
    updateMany?: declared_plansUpdateManyWithWhereWithoutStudy_plansInput | declared_plansUpdateManyWithWhereWithoutStudy_plansInput[]
    deleteMany?: declared_plansScalarWhereInput | declared_plansScalarWhereInput[]
  }

  export type plan_core_coursesUncheckedUpdateManyWithoutStudy_plansNestedInput = {
    create?: XOR<plan_core_coursesCreateWithoutStudy_plansInput, plan_core_coursesUncheckedCreateWithoutStudy_plansInput> | plan_core_coursesCreateWithoutStudy_plansInput[] | plan_core_coursesUncheckedCreateWithoutStudy_plansInput[]
    connectOrCreate?: plan_core_coursesCreateOrConnectWithoutStudy_plansInput | plan_core_coursesCreateOrConnectWithoutStudy_plansInput[]
    upsert?: plan_core_coursesUpsertWithWhereUniqueWithoutStudy_plansInput | plan_core_coursesUpsertWithWhereUniqueWithoutStudy_plansInput[]
    createMany?: plan_core_coursesCreateManyStudy_plansInputEnvelope
    set?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    disconnect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    delete?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    connect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    update?: plan_core_coursesUpdateWithWhereUniqueWithoutStudy_plansInput | plan_core_coursesUpdateWithWhereUniqueWithoutStudy_plansInput[]
    updateMany?: plan_core_coursesUpdateManyWithWhereWithoutStudy_plansInput | plan_core_coursesUpdateManyWithWhereWithoutStudy_plansInput[]
    deleteMany?: plan_core_coursesScalarWhereInput | plan_core_coursesScalarWhereInput[]
  }

  export type semestersCreateNestedOneWithoutCourse_offeringsInput = {
    create?: XOR<semestersCreateWithoutCourse_offeringsInput, semestersUncheckedCreateWithoutCourse_offeringsInput>
    connectOrCreate?: semestersCreateOrConnectWithoutCourse_offeringsInput
    connect?: semestersWhereUniqueInput
  }

  export type coursesCreateNestedOneWithoutCourse_offeringsInput = {
    create?: XOR<coursesCreateWithoutCourse_offeringsInput, coursesUncheckedCreateWithoutCourse_offeringsInput>
    connectOrCreate?: coursesCreateOrConnectWithoutCourse_offeringsInput
    connect?: coursesWhereUniqueInput
  }

  export type course_reservationsCreateNestedManyWithoutCourse_offeringsInput = {
    create?: XOR<course_reservationsCreateWithoutCourse_offeringsInput, course_reservationsUncheckedCreateWithoutCourse_offeringsInput> | course_reservationsCreateWithoutCourse_offeringsInput[] | course_reservationsUncheckedCreateWithoutCourse_offeringsInput[]
    connectOrCreate?: course_reservationsCreateOrConnectWithoutCourse_offeringsInput | course_reservationsCreateOrConnectWithoutCourse_offeringsInput[]
    createMany?: course_reservationsCreateManyCourse_offeringsInputEnvelope
    connect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
  }

  export type course_reservationsUncheckedCreateNestedManyWithoutCourse_offeringsInput = {
    create?: XOR<course_reservationsCreateWithoutCourse_offeringsInput, course_reservationsUncheckedCreateWithoutCourse_offeringsInput> | course_reservationsCreateWithoutCourse_offeringsInput[] | course_reservationsUncheckedCreateWithoutCourse_offeringsInput[]
    connectOrCreate?: course_reservationsCreateOrConnectWithoutCourse_offeringsInput | course_reservationsCreateOrConnectWithoutCourse_offeringsInput[]
    createMany?: course_reservationsCreateManyCourse_offeringsInputEnvelope
    connect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
  }

  export type semestersUpdateOneRequiredWithoutCourse_offeringsNestedInput = {
    create?: XOR<semestersCreateWithoutCourse_offeringsInput, semestersUncheckedCreateWithoutCourse_offeringsInput>
    connectOrCreate?: semestersCreateOrConnectWithoutCourse_offeringsInput
    upsert?: semestersUpsertWithoutCourse_offeringsInput
    connect?: semestersWhereUniqueInput
    update?: XOR<XOR<semestersUpdateToOneWithWhereWithoutCourse_offeringsInput, semestersUpdateWithoutCourse_offeringsInput>, semestersUncheckedUpdateWithoutCourse_offeringsInput>
  }

  export type coursesUpdateOneRequiredWithoutCourse_offeringsNestedInput = {
    create?: XOR<coursesCreateWithoutCourse_offeringsInput, coursesUncheckedCreateWithoutCourse_offeringsInput>
    connectOrCreate?: coursesCreateOrConnectWithoutCourse_offeringsInput
    upsert?: coursesUpsertWithoutCourse_offeringsInput
    connect?: coursesWhereUniqueInput
    update?: XOR<XOR<coursesUpdateToOneWithWhereWithoutCourse_offeringsInput, coursesUpdateWithoutCourse_offeringsInput>, coursesUncheckedUpdateWithoutCourse_offeringsInput>
  }

  export type course_reservationsUpdateManyWithoutCourse_offeringsNestedInput = {
    create?: XOR<course_reservationsCreateWithoutCourse_offeringsInput, course_reservationsUncheckedCreateWithoutCourse_offeringsInput> | course_reservationsCreateWithoutCourse_offeringsInput[] | course_reservationsUncheckedCreateWithoutCourse_offeringsInput[]
    connectOrCreate?: course_reservationsCreateOrConnectWithoutCourse_offeringsInput | course_reservationsCreateOrConnectWithoutCourse_offeringsInput[]
    upsert?: course_reservationsUpsertWithWhereUniqueWithoutCourse_offeringsInput | course_reservationsUpsertWithWhereUniqueWithoutCourse_offeringsInput[]
    createMany?: course_reservationsCreateManyCourse_offeringsInputEnvelope
    set?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    disconnect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    delete?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    connect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    update?: course_reservationsUpdateWithWhereUniqueWithoutCourse_offeringsInput | course_reservationsUpdateWithWhereUniqueWithoutCourse_offeringsInput[]
    updateMany?: course_reservationsUpdateManyWithWhereWithoutCourse_offeringsInput | course_reservationsUpdateManyWithWhereWithoutCourse_offeringsInput[]
    deleteMany?: course_reservationsScalarWhereInput | course_reservationsScalarWhereInput[]
  }

  export type course_reservationsUncheckedUpdateManyWithoutCourse_offeringsNestedInput = {
    create?: XOR<course_reservationsCreateWithoutCourse_offeringsInput, course_reservationsUncheckedCreateWithoutCourse_offeringsInput> | course_reservationsCreateWithoutCourse_offeringsInput[] | course_reservationsUncheckedCreateWithoutCourse_offeringsInput[]
    connectOrCreate?: course_reservationsCreateOrConnectWithoutCourse_offeringsInput | course_reservationsCreateOrConnectWithoutCourse_offeringsInput[]
    upsert?: course_reservationsUpsertWithWhereUniqueWithoutCourse_offeringsInput | course_reservationsUpsertWithWhereUniqueWithoutCourse_offeringsInput[]
    createMany?: course_reservationsCreateManyCourse_offeringsInputEnvelope
    set?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    disconnect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    delete?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    connect?: course_reservationsWhereUniqueInput | course_reservationsWhereUniqueInput[]
    update?: course_reservationsUpdateWithWhereUniqueWithoutCourse_offeringsInput | course_reservationsUpdateWithWhereUniqueWithoutCourse_offeringsInput[]
    updateMany?: course_reservationsUpdateManyWithWhereWithoutCourse_offeringsInput | course_reservationsUpdateManyWithWhereWithoutCourse_offeringsInput[]
    deleteMany?: course_reservationsScalarWhereInput | course_reservationsScalarWhereInput[]
  }

  export type course_offeringsCreateNestedOneWithoutCourse_reservationsInput = {
    create?: XOR<course_offeringsCreateWithoutCourse_reservationsInput, course_offeringsUncheckedCreateWithoutCourse_reservationsInput>
    connectOrCreate?: course_offeringsCreateOrConnectWithoutCourse_reservationsInput
    connect?: course_offeringsWhereUniqueInput
  }

  export type declared_plansCreateNestedOneWithoutCourse_reservationsInput = {
    create?: XOR<declared_plansCreateWithoutCourse_reservationsInput, declared_plansUncheckedCreateWithoutCourse_reservationsInput>
    connectOrCreate?: declared_plansCreateOrConnectWithoutCourse_reservationsInput
    connect?: declared_plansWhereUniqueInput
  }

  export type course_offeringsUpdateOneRequiredWithoutCourse_reservationsNestedInput = {
    create?: XOR<course_offeringsCreateWithoutCourse_reservationsInput, course_offeringsUncheckedCreateWithoutCourse_reservationsInput>
    connectOrCreate?: course_offeringsCreateOrConnectWithoutCourse_reservationsInput
    upsert?: course_offeringsUpsertWithoutCourse_reservationsInput
    connect?: course_offeringsWhereUniqueInput
    update?: XOR<XOR<course_offeringsUpdateToOneWithWhereWithoutCourse_reservationsInput, course_offeringsUpdateWithoutCourse_reservationsInput>, course_offeringsUncheckedUpdateWithoutCourse_reservationsInput>
  }

  export type declared_plansUpdateOneRequiredWithoutCourse_reservationsNestedInput = {
    create?: XOR<declared_plansCreateWithoutCourse_reservationsInput, declared_plansUncheckedCreateWithoutCourse_reservationsInput>
    connectOrCreate?: declared_plansCreateOrConnectWithoutCourse_reservationsInput
    upsert?: declared_plansUpsertWithoutCourse_reservationsInput
    connect?: declared_plansWhereUniqueInput
    update?: XOR<XOR<declared_plansUpdateToOneWithWhereWithoutCourse_reservationsInput, declared_plansUpdateWithoutCourse_reservationsInput>, declared_plansUncheckedUpdateWithoutCourse_reservationsInput>
  }

  export type course_offeringsCreateNestedManyWithoutCoursesInput = {
    create?: XOR<course_offeringsCreateWithoutCoursesInput, course_offeringsUncheckedCreateWithoutCoursesInput> | course_offeringsCreateWithoutCoursesInput[] | course_offeringsUncheckedCreateWithoutCoursesInput[]
    connectOrCreate?: course_offeringsCreateOrConnectWithoutCoursesInput | course_offeringsCreateOrConnectWithoutCoursesInput[]
    createMany?: course_offeringsCreateManyCoursesInputEnvelope
    connect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
  }

  export type plan_core_coursesCreateNestedManyWithoutCoursesInput = {
    create?: XOR<plan_core_coursesCreateWithoutCoursesInput, plan_core_coursesUncheckedCreateWithoutCoursesInput> | plan_core_coursesCreateWithoutCoursesInput[] | plan_core_coursesUncheckedCreateWithoutCoursesInput[]
    connectOrCreate?: plan_core_coursesCreateOrConnectWithoutCoursesInput | plan_core_coursesCreateOrConnectWithoutCoursesInput[]
    createMany?: plan_core_coursesCreateManyCoursesInputEnvelope
    connect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
  }

  export type course_offeringsUncheckedCreateNestedManyWithoutCoursesInput = {
    create?: XOR<course_offeringsCreateWithoutCoursesInput, course_offeringsUncheckedCreateWithoutCoursesInput> | course_offeringsCreateWithoutCoursesInput[] | course_offeringsUncheckedCreateWithoutCoursesInput[]
    connectOrCreate?: course_offeringsCreateOrConnectWithoutCoursesInput | course_offeringsCreateOrConnectWithoutCoursesInput[]
    createMany?: course_offeringsCreateManyCoursesInputEnvelope
    connect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
  }

  export type plan_core_coursesUncheckedCreateNestedManyWithoutCoursesInput = {
    create?: XOR<plan_core_coursesCreateWithoutCoursesInput, plan_core_coursesUncheckedCreateWithoutCoursesInput> | plan_core_coursesCreateWithoutCoursesInput[] | plan_core_coursesUncheckedCreateWithoutCoursesInput[]
    connectOrCreate?: plan_core_coursesCreateOrConnectWithoutCoursesInput | plan_core_coursesCreateOrConnectWithoutCoursesInput[]
    createMany?: plan_core_coursesCreateManyCoursesInputEnvelope
    connect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
  }

  export type course_offeringsUpdateManyWithoutCoursesNestedInput = {
    create?: XOR<course_offeringsCreateWithoutCoursesInput, course_offeringsUncheckedCreateWithoutCoursesInput> | course_offeringsCreateWithoutCoursesInput[] | course_offeringsUncheckedCreateWithoutCoursesInput[]
    connectOrCreate?: course_offeringsCreateOrConnectWithoutCoursesInput | course_offeringsCreateOrConnectWithoutCoursesInput[]
    upsert?: course_offeringsUpsertWithWhereUniqueWithoutCoursesInput | course_offeringsUpsertWithWhereUniqueWithoutCoursesInput[]
    createMany?: course_offeringsCreateManyCoursesInputEnvelope
    set?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    disconnect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    delete?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    connect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    update?: course_offeringsUpdateWithWhereUniqueWithoutCoursesInput | course_offeringsUpdateWithWhereUniqueWithoutCoursesInput[]
    updateMany?: course_offeringsUpdateManyWithWhereWithoutCoursesInput | course_offeringsUpdateManyWithWhereWithoutCoursesInput[]
    deleteMany?: course_offeringsScalarWhereInput | course_offeringsScalarWhereInput[]
  }

  export type plan_core_coursesUpdateManyWithoutCoursesNestedInput = {
    create?: XOR<plan_core_coursesCreateWithoutCoursesInput, plan_core_coursesUncheckedCreateWithoutCoursesInput> | plan_core_coursesCreateWithoutCoursesInput[] | plan_core_coursesUncheckedCreateWithoutCoursesInput[]
    connectOrCreate?: plan_core_coursesCreateOrConnectWithoutCoursesInput | plan_core_coursesCreateOrConnectWithoutCoursesInput[]
    upsert?: plan_core_coursesUpsertWithWhereUniqueWithoutCoursesInput | plan_core_coursesUpsertWithWhereUniqueWithoutCoursesInput[]
    createMany?: plan_core_coursesCreateManyCoursesInputEnvelope
    set?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    disconnect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    delete?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    connect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    update?: plan_core_coursesUpdateWithWhereUniqueWithoutCoursesInput | plan_core_coursesUpdateWithWhereUniqueWithoutCoursesInput[]
    updateMany?: plan_core_coursesUpdateManyWithWhereWithoutCoursesInput | plan_core_coursesUpdateManyWithWhereWithoutCoursesInput[]
    deleteMany?: plan_core_coursesScalarWhereInput | plan_core_coursesScalarWhereInput[]
  }

  export type course_offeringsUncheckedUpdateManyWithoutCoursesNestedInput = {
    create?: XOR<course_offeringsCreateWithoutCoursesInput, course_offeringsUncheckedCreateWithoutCoursesInput> | course_offeringsCreateWithoutCoursesInput[] | course_offeringsUncheckedCreateWithoutCoursesInput[]
    connectOrCreate?: course_offeringsCreateOrConnectWithoutCoursesInput | course_offeringsCreateOrConnectWithoutCoursesInput[]
    upsert?: course_offeringsUpsertWithWhereUniqueWithoutCoursesInput | course_offeringsUpsertWithWhereUniqueWithoutCoursesInput[]
    createMany?: course_offeringsCreateManyCoursesInputEnvelope
    set?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    disconnect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    delete?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    connect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    update?: course_offeringsUpdateWithWhereUniqueWithoutCoursesInput | course_offeringsUpdateWithWhereUniqueWithoutCoursesInput[]
    updateMany?: course_offeringsUpdateManyWithWhereWithoutCoursesInput | course_offeringsUpdateManyWithWhereWithoutCoursesInput[]
    deleteMany?: course_offeringsScalarWhereInput | course_offeringsScalarWhereInput[]
  }

  export type plan_core_coursesUncheckedUpdateManyWithoutCoursesNestedInput = {
    create?: XOR<plan_core_coursesCreateWithoutCoursesInput, plan_core_coursesUncheckedCreateWithoutCoursesInput> | plan_core_coursesCreateWithoutCoursesInput[] | plan_core_coursesUncheckedCreateWithoutCoursesInput[]
    connectOrCreate?: plan_core_coursesCreateOrConnectWithoutCoursesInput | plan_core_coursesCreateOrConnectWithoutCoursesInput[]
    upsert?: plan_core_coursesUpsertWithWhereUniqueWithoutCoursesInput | plan_core_coursesUpsertWithWhereUniqueWithoutCoursesInput[]
    createMany?: plan_core_coursesCreateManyCoursesInputEnvelope
    set?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    disconnect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    delete?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    connect?: plan_core_coursesWhereUniqueInput | plan_core_coursesWhereUniqueInput[]
    update?: plan_core_coursesUpdateWithWhereUniqueWithoutCoursesInput | plan_core_coursesUpdateWithWhereUniqueWithoutCoursesInput[]
    updateMany?: plan_core_coursesUpdateManyWithWhereWithoutCoursesInput | plan_core_coursesUpdateManyWithWhereWithoutCoursesInput[]
    deleteMany?: plan_core_coursesScalarWhereInput | plan_core_coursesScalarWhereInput[]
  }

  export type study_plansCreateNestedOneWithoutPlan_core_coursesInput = {
    create?: XOR<study_plansCreateWithoutPlan_core_coursesInput, study_plansUncheckedCreateWithoutPlan_core_coursesInput>
    connectOrCreate?: study_plansCreateOrConnectWithoutPlan_core_coursesInput
    connect?: study_plansWhereUniqueInput
  }

  export type coursesCreateNestedOneWithoutPlan_core_coursesInput = {
    create?: XOR<coursesCreateWithoutPlan_core_coursesInput, coursesUncheckedCreateWithoutPlan_core_coursesInput>
    connectOrCreate?: coursesCreateOrConnectWithoutPlan_core_coursesInput
    connect?: coursesWhereUniqueInput
  }

  export type study_plansUpdateOneRequiredWithoutPlan_core_coursesNestedInput = {
    create?: XOR<study_plansCreateWithoutPlan_core_coursesInput, study_plansUncheckedCreateWithoutPlan_core_coursesInput>
    connectOrCreate?: study_plansCreateOrConnectWithoutPlan_core_coursesInput
    upsert?: study_plansUpsertWithoutPlan_core_coursesInput
    connect?: study_plansWhereUniqueInput
    update?: XOR<XOR<study_plansUpdateToOneWithWhereWithoutPlan_core_coursesInput, study_plansUpdateWithoutPlan_core_coursesInput>, study_plansUncheckedUpdateWithoutPlan_core_coursesInput>
  }

  export type coursesUpdateOneRequiredWithoutPlan_core_coursesNestedInput = {
    create?: XOR<coursesCreateWithoutPlan_core_coursesInput, coursesUncheckedCreateWithoutPlan_core_coursesInput>
    connectOrCreate?: coursesCreateOrConnectWithoutPlan_core_coursesInput
    upsert?: coursesUpsertWithoutPlan_core_coursesInput
    connect?: coursesWhereUniqueInput
    update?: XOR<XOR<coursesUpdateToOneWithWhereWithoutPlan_core_coursesInput, coursesUpdateWithoutPlan_core_coursesInput>, coursesUncheckedUpdateWithoutPlan_core_coursesInput>
  }

  export type semestersCreateNestedOneWithoutReservation_periodsInput = {
    create?: XOR<semestersCreateWithoutReservation_periodsInput, semestersUncheckedCreateWithoutReservation_periodsInput>
    connectOrCreate?: semestersCreateOrConnectWithoutReservation_periodsInput
    connect?: semestersWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type semestersUpdateOneRequiredWithoutReservation_periodsNestedInput = {
    create?: XOR<semestersCreateWithoutReservation_periodsInput, semestersUncheckedCreateWithoutReservation_periodsInput>
    connectOrCreate?: semestersCreateOrConnectWithoutReservation_periodsInput
    upsert?: semestersUpsertWithoutReservation_periodsInput
    connect?: semestersWhereUniqueInput
    update?: XOR<XOR<semestersUpdateToOneWithWhereWithoutReservation_periodsInput, semestersUpdateWithoutReservation_periodsInput>, semestersUncheckedUpdateWithoutReservation_periodsInput>
  }

  export type course_offeringsCreateNestedManyWithoutSemestersInput = {
    create?: XOR<course_offeringsCreateWithoutSemestersInput, course_offeringsUncheckedCreateWithoutSemestersInput> | course_offeringsCreateWithoutSemestersInput[] | course_offeringsUncheckedCreateWithoutSemestersInput[]
    connectOrCreate?: course_offeringsCreateOrConnectWithoutSemestersInput | course_offeringsCreateOrConnectWithoutSemestersInput[]
    createMany?: course_offeringsCreateManySemestersInputEnvelope
    connect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
  }

  export type reservation_periodsCreateNestedManyWithoutSemestersInput = {
    create?: XOR<reservation_periodsCreateWithoutSemestersInput, reservation_periodsUncheckedCreateWithoutSemestersInput> | reservation_periodsCreateWithoutSemestersInput[] | reservation_periodsUncheckedCreateWithoutSemestersInput[]
    connectOrCreate?: reservation_periodsCreateOrConnectWithoutSemestersInput | reservation_periodsCreateOrConnectWithoutSemestersInput[]
    createMany?: reservation_periodsCreateManySemestersInputEnvelope
    connect?: reservation_periodsWhereUniqueInput | reservation_periodsWhereUniqueInput[]
  }

  export type course_offeringsUncheckedCreateNestedManyWithoutSemestersInput = {
    create?: XOR<course_offeringsCreateWithoutSemestersInput, course_offeringsUncheckedCreateWithoutSemestersInput> | course_offeringsCreateWithoutSemestersInput[] | course_offeringsUncheckedCreateWithoutSemestersInput[]
    connectOrCreate?: course_offeringsCreateOrConnectWithoutSemestersInput | course_offeringsCreateOrConnectWithoutSemestersInput[]
    createMany?: course_offeringsCreateManySemestersInputEnvelope
    connect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
  }

  export type reservation_periodsUncheckedCreateNestedManyWithoutSemestersInput = {
    create?: XOR<reservation_periodsCreateWithoutSemestersInput, reservation_periodsUncheckedCreateWithoutSemestersInput> | reservation_periodsCreateWithoutSemestersInput[] | reservation_periodsUncheckedCreateWithoutSemestersInput[]
    connectOrCreate?: reservation_periodsCreateOrConnectWithoutSemestersInput | reservation_periodsCreateOrConnectWithoutSemestersInput[]
    createMany?: reservation_periodsCreateManySemestersInputEnvelope
    connect?: reservation_periodsWhereUniqueInput | reservation_periodsWhereUniqueInput[]
  }

  export type course_offeringsUpdateManyWithoutSemestersNestedInput = {
    create?: XOR<course_offeringsCreateWithoutSemestersInput, course_offeringsUncheckedCreateWithoutSemestersInput> | course_offeringsCreateWithoutSemestersInput[] | course_offeringsUncheckedCreateWithoutSemestersInput[]
    connectOrCreate?: course_offeringsCreateOrConnectWithoutSemestersInput | course_offeringsCreateOrConnectWithoutSemestersInput[]
    upsert?: course_offeringsUpsertWithWhereUniqueWithoutSemestersInput | course_offeringsUpsertWithWhereUniqueWithoutSemestersInput[]
    createMany?: course_offeringsCreateManySemestersInputEnvelope
    set?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    disconnect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    delete?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    connect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    update?: course_offeringsUpdateWithWhereUniqueWithoutSemestersInput | course_offeringsUpdateWithWhereUniqueWithoutSemestersInput[]
    updateMany?: course_offeringsUpdateManyWithWhereWithoutSemestersInput | course_offeringsUpdateManyWithWhereWithoutSemestersInput[]
    deleteMany?: course_offeringsScalarWhereInput | course_offeringsScalarWhereInput[]
  }

  export type reservation_periodsUpdateManyWithoutSemestersNestedInput = {
    create?: XOR<reservation_periodsCreateWithoutSemestersInput, reservation_periodsUncheckedCreateWithoutSemestersInput> | reservation_periodsCreateWithoutSemestersInput[] | reservation_periodsUncheckedCreateWithoutSemestersInput[]
    connectOrCreate?: reservation_periodsCreateOrConnectWithoutSemestersInput | reservation_periodsCreateOrConnectWithoutSemestersInput[]
    upsert?: reservation_periodsUpsertWithWhereUniqueWithoutSemestersInput | reservation_periodsUpsertWithWhereUniqueWithoutSemestersInput[]
    createMany?: reservation_periodsCreateManySemestersInputEnvelope
    set?: reservation_periodsWhereUniqueInput | reservation_periodsWhereUniqueInput[]
    disconnect?: reservation_periodsWhereUniqueInput | reservation_periodsWhereUniqueInput[]
    delete?: reservation_periodsWhereUniqueInput | reservation_periodsWhereUniqueInput[]
    connect?: reservation_periodsWhereUniqueInput | reservation_periodsWhereUniqueInput[]
    update?: reservation_periodsUpdateWithWhereUniqueWithoutSemestersInput | reservation_periodsUpdateWithWhereUniqueWithoutSemestersInput[]
    updateMany?: reservation_periodsUpdateManyWithWhereWithoutSemestersInput | reservation_periodsUpdateManyWithWhereWithoutSemestersInput[]
    deleteMany?: reservation_periodsScalarWhereInput | reservation_periodsScalarWhereInput[]
  }

  export type course_offeringsUncheckedUpdateManyWithoutSemestersNestedInput = {
    create?: XOR<course_offeringsCreateWithoutSemestersInput, course_offeringsUncheckedCreateWithoutSemestersInput> | course_offeringsCreateWithoutSemestersInput[] | course_offeringsUncheckedCreateWithoutSemestersInput[]
    connectOrCreate?: course_offeringsCreateOrConnectWithoutSemestersInput | course_offeringsCreateOrConnectWithoutSemestersInput[]
    upsert?: course_offeringsUpsertWithWhereUniqueWithoutSemestersInput | course_offeringsUpsertWithWhereUniqueWithoutSemestersInput[]
    createMany?: course_offeringsCreateManySemestersInputEnvelope
    set?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    disconnect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    delete?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    connect?: course_offeringsWhereUniqueInput | course_offeringsWhereUniqueInput[]
    update?: course_offeringsUpdateWithWhereUniqueWithoutSemestersInput | course_offeringsUpdateWithWhereUniqueWithoutSemestersInput[]
    updateMany?: course_offeringsUpdateManyWithWhereWithoutSemestersInput | course_offeringsUpdateManyWithWhereWithoutSemestersInput[]
    deleteMany?: course_offeringsScalarWhereInput | course_offeringsScalarWhereInput[]
  }

  export type reservation_periodsUncheckedUpdateManyWithoutSemestersNestedInput = {
    create?: XOR<reservation_periodsCreateWithoutSemestersInput, reservation_periodsUncheckedCreateWithoutSemestersInput> | reservation_periodsCreateWithoutSemestersInput[] | reservation_periodsUncheckedCreateWithoutSemestersInput[]
    connectOrCreate?: reservation_periodsCreateOrConnectWithoutSemestersInput | reservation_periodsCreateOrConnectWithoutSemestersInput[]
    upsert?: reservation_periodsUpsertWithWhereUniqueWithoutSemestersInput | reservation_periodsUpsertWithWhereUniqueWithoutSemestersInput[]
    createMany?: reservation_periodsCreateManySemestersInputEnvelope
    set?: reservation_periodsWhereUniqueInput | reservation_periodsWhereUniqueInput[]
    disconnect?: reservation_periodsWhereUniqueInput | reservation_periodsWhereUniqueInput[]
    delete?: reservation_periodsWhereUniqueInput | reservation_periodsWhereUniqueInput[]
    connect?: reservation_periodsWhereUniqueInput | reservation_periodsWhereUniqueInput[]
    update?: reservation_periodsUpdateWithWhereUniqueWithoutSemestersInput | reservation_periodsUpdateWithWhereUniqueWithoutSemestersInput[]
    updateMany?: reservation_periodsUpdateManyWithWhereWithoutSemestersInput | reservation_periodsUpdateManyWithWhereWithoutSemestersInput[]
    deleteMany?: reservation_periodsScalarWhereInput | reservation_periodsScalarWhereInput[]
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumdeclared_plans_statusFilter<$PrismaModel = never> = {
    equals?: $Enums.declared_plans_status | Enumdeclared_plans_statusFieldRefInput<$PrismaModel>
    in?: $Enums.declared_plans_status[]
    notIn?: $Enums.declared_plans_status[]
    not?: NestedEnumdeclared_plans_statusFilter<$PrismaModel> | $Enums.declared_plans_status
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumdeclared_plans_statusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.declared_plans_status | Enumdeclared_plans_statusFieldRefInput<$PrismaModel>
    in?: $Enums.declared_plans_status[]
    notIn?: $Enums.declared_plans_status[]
    not?: NestedEnumdeclared_plans_statusWithAggregatesFilter<$PrismaModel> | $Enums.declared_plans_status
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumdeclared_plans_statusFilter<$PrismaModel>
    _max?: NestedEnumdeclared_plans_statusFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type course_reservationsCreateWithoutDeclared_plansInput = {
    reserved_at?: Date | string
    course_offerings: course_offeringsCreateNestedOneWithoutCourse_reservationsInput
  }

  export type course_reservationsUncheckedCreateWithoutDeclared_plansInput = {
    course_offering_id: number
    reserved_at?: Date | string
  }

  export type course_reservationsCreateOrConnectWithoutDeclared_plansInput = {
    where: course_reservationsWhereUniqueInput
    create: XOR<course_reservationsCreateWithoutDeclared_plansInput, course_reservationsUncheckedCreateWithoutDeclared_plansInput>
  }

  export type course_reservationsCreateManyDeclared_plansInputEnvelope = {
    data: course_reservationsCreateManyDeclared_plansInput | course_reservationsCreateManyDeclared_plansInput[]
    skipDuplicates?: boolean
  }

  export type study_plansCreateWithoutDeclared_plansInput = {
    plan_code: string
    name_eng: string
    name_th: string
    plan_core_courses?: plan_core_coursesCreateNestedManyWithoutStudy_plansInput
  }

  export type study_plansUncheckedCreateWithoutDeclared_plansInput = {
    id?: number
    plan_code: string
    name_eng: string
    name_th: string
    plan_core_courses?: plan_core_coursesUncheckedCreateNestedManyWithoutStudy_plansInput
  }

  export type study_plansCreateOrConnectWithoutDeclared_plansInput = {
    where: study_plansWhereUniqueInput
    create: XOR<study_plansCreateWithoutDeclared_plansInput, study_plansUncheckedCreateWithoutDeclared_plansInput>
  }

  export type course_reservationsUpsertWithWhereUniqueWithoutDeclared_plansInput = {
    where: course_reservationsWhereUniqueInput
    update: XOR<course_reservationsUpdateWithoutDeclared_plansInput, course_reservationsUncheckedUpdateWithoutDeclared_plansInput>
    create: XOR<course_reservationsCreateWithoutDeclared_plansInput, course_reservationsUncheckedCreateWithoutDeclared_plansInput>
  }

  export type course_reservationsUpdateWithWhereUniqueWithoutDeclared_plansInput = {
    where: course_reservationsWhereUniqueInput
    data: XOR<course_reservationsUpdateWithoutDeclared_plansInput, course_reservationsUncheckedUpdateWithoutDeclared_plansInput>
  }

  export type course_reservationsUpdateManyWithWhereWithoutDeclared_plansInput = {
    where: course_reservationsScalarWhereInput
    data: XOR<course_reservationsUpdateManyMutationInput, course_reservationsUncheckedUpdateManyWithoutDeclared_plansInput>
  }

  export type course_reservationsScalarWhereInput = {
    AND?: course_reservationsScalarWhereInput | course_reservationsScalarWhereInput[]
    OR?: course_reservationsScalarWhereInput[]
    NOT?: course_reservationsScalarWhereInput | course_reservationsScalarWhereInput[]
    student_id?: StringFilter<"course_reservations"> | string
    course_offering_id?: IntFilter<"course_reservations"> | number
    reserved_at?: DateTimeFilter<"course_reservations"> | Date | string
  }

  export type study_plansUpsertWithoutDeclared_plansInput = {
    update: XOR<study_plansUpdateWithoutDeclared_plansInput, study_plansUncheckedUpdateWithoutDeclared_plansInput>
    create: XOR<study_plansCreateWithoutDeclared_plansInput, study_plansUncheckedCreateWithoutDeclared_plansInput>
    where?: study_plansWhereInput
  }

  export type study_plansUpdateToOneWithWhereWithoutDeclared_plansInput = {
    where?: study_plansWhereInput
    data: XOR<study_plansUpdateWithoutDeclared_plansInput, study_plansUncheckedUpdateWithoutDeclared_plansInput>
  }

  export type study_plansUpdateWithoutDeclared_plansInput = {
    plan_code?: StringFieldUpdateOperationsInput | string
    name_eng?: StringFieldUpdateOperationsInput | string
    name_th?: StringFieldUpdateOperationsInput | string
    plan_core_courses?: plan_core_coursesUpdateManyWithoutStudy_plansNestedInput
  }

  export type study_plansUncheckedUpdateWithoutDeclared_plansInput = {
    id?: IntFieldUpdateOperationsInput | number
    plan_code?: StringFieldUpdateOperationsInput | string
    name_eng?: StringFieldUpdateOperationsInput | string
    name_th?: StringFieldUpdateOperationsInput | string
    plan_core_courses?: plan_core_coursesUncheckedUpdateManyWithoutStudy_plansNestedInput
  }

  export type declared_plansCreateWithoutStudy_plansInput = {
    student_id: string
    status?: $Enums.declared_plans_status
    created_at?: Date | string
    updated_at?: Date | string
    course_reservations?: course_reservationsCreateNestedManyWithoutDeclared_plansInput
  }

  export type declared_plansUncheckedCreateWithoutStudy_plansInput = {
    student_id: string
    status?: $Enums.declared_plans_status
    created_at?: Date | string
    updated_at?: Date | string
    course_reservations?: course_reservationsUncheckedCreateNestedManyWithoutDeclared_plansInput
  }

  export type declared_plansCreateOrConnectWithoutStudy_plansInput = {
    where: declared_plansWhereUniqueInput
    create: XOR<declared_plansCreateWithoutStudy_plansInput, declared_plansUncheckedCreateWithoutStudy_plansInput>
  }

  export type declared_plansCreateManyStudy_plansInputEnvelope = {
    data: declared_plansCreateManyStudy_plansInput | declared_plansCreateManyStudy_plansInput[]
    skipDuplicates?: boolean
  }

  export type plan_core_coursesCreateWithoutStudy_plansInput = {
    courses: coursesCreateNestedOneWithoutPlan_core_coursesInput
  }

  export type plan_core_coursesUncheckedCreateWithoutStudy_plansInput = {
    course_id: number
  }

  export type plan_core_coursesCreateOrConnectWithoutStudy_plansInput = {
    where: plan_core_coursesWhereUniqueInput
    create: XOR<plan_core_coursesCreateWithoutStudy_plansInput, plan_core_coursesUncheckedCreateWithoutStudy_plansInput>
  }

  export type plan_core_coursesCreateManyStudy_plansInputEnvelope = {
    data: plan_core_coursesCreateManyStudy_plansInput | plan_core_coursesCreateManyStudy_plansInput[]
    skipDuplicates?: boolean
  }

  export type declared_plansUpsertWithWhereUniqueWithoutStudy_plansInput = {
    where: declared_plansWhereUniqueInput
    update: XOR<declared_plansUpdateWithoutStudy_plansInput, declared_plansUncheckedUpdateWithoutStudy_plansInput>
    create: XOR<declared_plansCreateWithoutStudy_plansInput, declared_plansUncheckedCreateWithoutStudy_plansInput>
  }

  export type declared_plansUpdateWithWhereUniqueWithoutStudy_plansInput = {
    where: declared_plansWhereUniqueInput
    data: XOR<declared_plansUpdateWithoutStudy_plansInput, declared_plansUncheckedUpdateWithoutStudy_plansInput>
  }

  export type declared_plansUpdateManyWithWhereWithoutStudy_plansInput = {
    where: declared_plansScalarWhereInput
    data: XOR<declared_plansUpdateManyMutationInput, declared_plansUncheckedUpdateManyWithoutStudy_plansInput>
  }

  export type declared_plansScalarWhereInput = {
    AND?: declared_plansScalarWhereInput | declared_plansScalarWhereInput[]
    OR?: declared_plansScalarWhereInput[]
    NOT?: declared_plansScalarWhereInput | declared_plansScalarWhereInput[]
    student_id?: StringFilter<"declared_plans"> | string
    plan_id?: IntNullableFilter<"declared_plans"> | number | null
    status?: Enumdeclared_plans_statusFilter<"declared_plans"> | $Enums.declared_plans_status
    created_at?: DateTimeFilter<"declared_plans"> | Date | string
    updated_at?: DateTimeFilter<"declared_plans"> | Date | string
  }

  export type plan_core_coursesUpsertWithWhereUniqueWithoutStudy_plansInput = {
    where: plan_core_coursesWhereUniqueInput
    update: XOR<plan_core_coursesUpdateWithoutStudy_plansInput, plan_core_coursesUncheckedUpdateWithoutStudy_plansInput>
    create: XOR<plan_core_coursesCreateWithoutStudy_plansInput, plan_core_coursesUncheckedCreateWithoutStudy_plansInput>
  }

  export type plan_core_coursesUpdateWithWhereUniqueWithoutStudy_plansInput = {
    where: plan_core_coursesWhereUniqueInput
    data: XOR<plan_core_coursesUpdateWithoutStudy_plansInput, plan_core_coursesUncheckedUpdateWithoutStudy_plansInput>
  }

  export type plan_core_coursesUpdateManyWithWhereWithoutStudy_plansInput = {
    where: plan_core_coursesScalarWhereInput
    data: XOR<plan_core_coursesUpdateManyMutationInput, plan_core_coursesUncheckedUpdateManyWithoutStudy_plansInput>
  }

  export type plan_core_coursesScalarWhereInput = {
    AND?: plan_core_coursesScalarWhereInput | plan_core_coursesScalarWhereInput[]
    OR?: plan_core_coursesScalarWhereInput[]
    NOT?: plan_core_coursesScalarWhereInput | plan_core_coursesScalarWhereInput[]
    plan_id?: IntFilter<"plan_core_courses"> | number
    course_id?: IntFilter<"plan_core_courses"> | number
  }

  export type semestersCreateWithoutCourse_offeringsInput = {
    name: string
    start_date: Date | string
    end_date: Date | string
    reservation_periods?: reservation_periodsCreateNestedManyWithoutSemestersInput
  }

  export type semestersUncheckedCreateWithoutCourse_offeringsInput = {
    id?: number
    name: string
    start_date: Date | string
    end_date: Date | string
    reservation_periods?: reservation_periodsUncheckedCreateNestedManyWithoutSemestersInput
  }

  export type semestersCreateOrConnectWithoutCourse_offeringsInput = {
    where: semestersWhereUniqueInput
    create: XOR<semestersCreateWithoutCourse_offeringsInput, semestersUncheckedCreateWithoutCourse_offeringsInput>
  }

  export type coursesCreateWithoutCourse_offeringsInput = {
    code: string
    title: string
    credits: number
    plan_core_courses?: plan_core_coursesCreateNestedManyWithoutCoursesInput
  }

  export type coursesUncheckedCreateWithoutCourse_offeringsInput = {
    id?: number
    code: string
    title: string
    credits: number
    plan_core_courses?: plan_core_coursesUncheckedCreateNestedManyWithoutCoursesInput
  }

  export type coursesCreateOrConnectWithoutCourse_offeringsInput = {
    where: coursesWhereUniqueInput
    create: XOR<coursesCreateWithoutCourse_offeringsInput, coursesUncheckedCreateWithoutCourse_offeringsInput>
  }

  export type course_reservationsCreateWithoutCourse_offeringsInput = {
    reserved_at?: Date | string
    declared_plans: declared_plansCreateNestedOneWithoutCourse_reservationsInput
  }

  export type course_reservationsUncheckedCreateWithoutCourse_offeringsInput = {
    student_id: string
    reserved_at?: Date | string
  }

  export type course_reservationsCreateOrConnectWithoutCourse_offeringsInput = {
    where: course_reservationsWhereUniqueInput
    create: XOR<course_reservationsCreateWithoutCourse_offeringsInput, course_reservationsUncheckedCreateWithoutCourse_offeringsInput>
  }

  export type course_reservationsCreateManyCourse_offeringsInputEnvelope = {
    data: course_reservationsCreateManyCourse_offeringsInput | course_reservationsCreateManyCourse_offeringsInput[]
    skipDuplicates?: boolean
  }

  export type semestersUpsertWithoutCourse_offeringsInput = {
    update: XOR<semestersUpdateWithoutCourse_offeringsInput, semestersUncheckedUpdateWithoutCourse_offeringsInput>
    create: XOR<semestersCreateWithoutCourse_offeringsInput, semestersUncheckedCreateWithoutCourse_offeringsInput>
    where?: semestersWhereInput
  }

  export type semestersUpdateToOneWithWhereWithoutCourse_offeringsInput = {
    where?: semestersWhereInput
    data: XOR<semestersUpdateWithoutCourse_offeringsInput, semestersUncheckedUpdateWithoutCourse_offeringsInput>
  }

  export type semestersUpdateWithoutCourse_offeringsInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    reservation_periods?: reservation_periodsUpdateManyWithoutSemestersNestedInput
  }

  export type semestersUncheckedUpdateWithoutCourse_offeringsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    reservation_periods?: reservation_periodsUncheckedUpdateManyWithoutSemestersNestedInput
  }

  export type coursesUpsertWithoutCourse_offeringsInput = {
    update: XOR<coursesUpdateWithoutCourse_offeringsInput, coursesUncheckedUpdateWithoutCourse_offeringsInput>
    create: XOR<coursesCreateWithoutCourse_offeringsInput, coursesUncheckedCreateWithoutCourse_offeringsInput>
    where?: coursesWhereInput
  }

  export type coursesUpdateToOneWithWhereWithoutCourse_offeringsInput = {
    where?: coursesWhereInput
    data: XOR<coursesUpdateWithoutCourse_offeringsInput, coursesUncheckedUpdateWithoutCourse_offeringsInput>
  }

  export type coursesUpdateWithoutCourse_offeringsInput = {
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
    plan_core_courses?: plan_core_coursesUpdateManyWithoutCoursesNestedInput
  }

  export type coursesUncheckedUpdateWithoutCourse_offeringsInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
    plan_core_courses?: plan_core_coursesUncheckedUpdateManyWithoutCoursesNestedInput
  }

  export type course_reservationsUpsertWithWhereUniqueWithoutCourse_offeringsInput = {
    where: course_reservationsWhereUniqueInput
    update: XOR<course_reservationsUpdateWithoutCourse_offeringsInput, course_reservationsUncheckedUpdateWithoutCourse_offeringsInput>
    create: XOR<course_reservationsCreateWithoutCourse_offeringsInput, course_reservationsUncheckedCreateWithoutCourse_offeringsInput>
  }

  export type course_reservationsUpdateWithWhereUniqueWithoutCourse_offeringsInput = {
    where: course_reservationsWhereUniqueInput
    data: XOR<course_reservationsUpdateWithoutCourse_offeringsInput, course_reservationsUncheckedUpdateWithoutCourse_offeringsInput>
  }

  export type course_reservationsUpdateManyWithWhereWithoutCourse_offeringsInput = {
    where: course_reservationsScalarWhereInput
    data: XOR<course_reservationsUpdateManyMutationInput, course_reservationsUncheckedUpdateManyWithoutCourse_offeringsInput>
  }

  export type course_offeringsCreateWithoutCourse_reservationsInput = {
    capacity: number
    semesters: semestersCreateNestedOneWithoutCourse_offeringsInput
    courses: coursesCreateNestedOneWithoutCourse_offeringsInput
  }

  export type course_offeringsUncheckedCreateWithoutCourse_reservationsInput = {
    id?: number
    semester_id: number
    course_id: number
    capacity: number
  }

  export type course_offeringsCreateOrConnectWithoutCourse_reservationsInput = {
    where: course_offeringsWhereUniqueInput
    create: XOR<course_offeringsCreateWithoutCourse_reservationsInput, course_offeringsUncheckedCreateWithoutCourse_reservationsInput>
  }

  export type declared_plansCreateWithoutCourse_reservationsInput = {
    student_id: string
    status?: $Enums.declared_plans_status
    created_at?: Date | string
    updated_at?: Date | string
    study_plans?: study_plansCreateNestedOneWithoutDeclared_plansInput
  }

  export type declared_plansUncheckedCreateWithoutCourse_reservationsInput = {
    student_id: string
    plan_id?: number | null
    status?: $Enums.declared_plans_status
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type declared_plansCreateOrConnectWithoutCourse_reservationsInput = {
    where: declared_plansWhereUniqueInput
    create: XOR<declared_plansCreateWithoutCourse_reservationsInput, declared_plansUncheckedCreateWithoutCourse_reservationsInput>
  }

  export type course_offeringsUpsertWithoutCourse_reservationsInput = {
    update: XOR<course_offeringsUpdateWithoutCourse_reservationsInput, course_offeringsUncheckedUpdateWithoutCourse_reservationsInput>
    create: XOR<course_offeringsCreateWithoutCourse_reservationsInput, course_offeringsUncheckedCreateWithoutCourse_reservationsInput>
    where?: course_offeringsWhereInput
  }

  export type course_offeringsUpdateToOneWithWhereWithoutCourse_reservationsInput = {
    where?: course_offeringsWhereInput
    data: XOR<course_offeringsUpdateWithoutCourse_reservationsInput, course_offeringsUncheckedUpdateWithoutCourse_reservationsInput>
  }

  export type course_offeringsUpdateWithoutCourse_reservationsInput = {
    capacity?: IntFieldUpdateOperationsInput | number
    semesters?: semestersUpdateOneRequiredWithoutCourse_offeringsNestedInput
    courses?: coursesUpdateOneRequiredWithoutCourse_offeringsNestedInput
  }

  export type course_offeringsUncheckedUpdateWithoutCourse_reservationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    semester_id?: IntFieldUpdateOperationsInput | number
    course_id?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
  }

  export type declared_plansUpsertWithoutCourse_reservationsInput = {
    update: XOR<declared_plansUpdateWithoutCourse_reservationsInput, declared_plansUncheckedUpdateWithoutCourse_reservationsInput>
    create: XOR<declared_plansCreateWithoutCourse_reservationsInput, declared_plansUncheckedCreateWithoutCourse_reservationsInput>
    where?: declared_plansWhereInput
  }

  export type declared_plansUpdateToOneWithWhereWithoutCourse_reservationsInput = {
    where?: declared_plansWhereInput
    data: XOR<declared_plansUpdateWithoutCourse_reservationsInput, declared_plansUncheckedUpdateWithoutCourse_reservationsInput>
  }

  export type declared_plansUpdateWithoutCourse_reservationsInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    status?: Enumdeclared_plans_statusFieldUpdateOperationsInput | $Enums.declared_plans_status
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    study_plans?: study_plansUpdateOneWithoutDeclared_plansNestedInput
  }

  export type declared_plansUncheckedUpdateWithoutCourse_reservationsInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    plan_id?: NullableIntFieldUpdateOperationsInput | number | null
    status?: Enumdeclared_plans_statusFieldUpdateOperationsInput | $Enums.declared_plans_status
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type course_offeringsCreateWithoutCoursesInput = {
    capacity: number
    semesters: semestersCreateNestedOneWithoutCourse_offeringsInput
    course_reservations?: course_reservationsCreateNestedManyWithoutCourse_offeringsInput
  }

  export type course_offeringsUncheckedCreateWithoutCoursesInput = {
    id?: number
    semester_id: number
    capacity: number
    course_reservations?: course_reservationsUncheckedCreateNestedManyWithoutCourse_offeringsInput
  }

  export type course_offeringsCreateOrConnectWithoutCoursesInput = {
    where: course_offeringsWhereUniqueInput
    create: XOR<course_offeringsCreateWithoutCoursesInput, course_offeringsUncheckedCreateWithoutCoursesInput>
  }

  export type course_offeringsCreateManyCoursesInputEnvelope = {
    data: course_offeringsCreateManyCoursesInput | course_offeringsCreateManyCoursesInput[]
    skipDuplicates?: boolean
  }

  export type plan_core_coursesCreateWithoutCoursesInput = {
    study_plans: study_plansCreateNestedOneWithoutPlan_core_coursesInput
  }

  export type plan_core_coursesUncheckedCreateWithoutCoursesInput = {
    plan_id: number
  }

  export type plan_core_coursesCreateOrConnectWithoutCoursesInput = {
    where: plan_core_coursesWhereUniqueInput
    create: XOR<plan_core_coursesCreateWithoutCoursesInput, plan_core_coursesUncheckedCreateWithoutCoursesInput>
  }

  export type plan_core_coursesCreateManyCoursesInputEnvelope = {
    data: plan_core_coursesCreateManyCoursesInput | plan_core_coursesCreateManyCoursesInput[]
    skipDuplicates?: boolean
  }

  export type course_offeringsUpsertWithWhereUniqueWithoutCoursesInput = {
    where: course_offeringsWhereUniqueInput
    update: XOR<course_offeringsUpdateWithoutCoursesInput, course_offeringsUncheckedUpdateWithoutCoursesInput>
    create: XOR<course_offeringsCreateWithoutCoursesInput, course_offeringsUncheckedCreateWithoutCoursesInput>
  }

  export type course_offeringsUpdateWithWhereUniqueWithoutCoursesInput = {
    where: course_offeringsWhereUniqueInput
    data: XOR<course_offeringsUpdateWithoutCoursesInput, course_offeringsUncheckedUpdateWithoutCoursesInput>
  }

  export type course_offeringsUpdateManyWithWhereWithoutCoursesInput = {
    where: course_offeringsScalarWhereInput
    data: XOR<course_offeringsUpdateManyMutationInput, course_offeringsUncheckedUpdateManyWithoutCoursesInput>
  }

  export type course_offeringsScalarWhereInput = {
    AND?: course_offeringsScalarWhereInput | course_offeringsScalarWhereInput[]
    OR?: course_offeringsScalarWhereInput[]
    NOT?: course_offeringsScalarWhereInput | course_offeringsScalarWhereInput[]
    id?: IntFilter<"course_offerings"> | number
    semester_id?: IntFilter<"course_offerings"> | number
    course_id?: IntFilter<"course_offerings"> | number
    capacity?: IntFilter<"course_offerings"> | number
  }

  export type plan_core_coursesUpsertWithWhereUniqueWithoutCoursesInput = {
    where: plan_core_coursesWhereUniqueInput
    update: XOR<plan_core_coursesUpdateWithoutCoursesInput, plan_core_coursesUncheckedUpdateWithoutCoursesInput>
    create: XOR<plan_core_coursesCreateWithoutCoursesInput, plan_core_coursesUncheckedCreateWithoutCoursesInput>
  }

  export type plan_core_coursesUpdateWithWhereUniqueWithoutCoursesInput = {
    where: plan_core_coursesWhereUniqueInput
    data: XOR<plan_core_coursesUpdateWithoutCoursesInput, plan_core_coursesUncheckedUpdateWithoutCoursesInput>
  }

  export type plan_core_coursesUpdateManyWithWhereWithoutCoursesInput = {
    where: plan_core_coursesScalarWhereInput
    data: XOR<plan_core_coursesUpdateManyMutationInput, plan_core_coursesUncheckedUpdateManyWithoutCoursesInput>
  }

  export type study_plansCreateWithoutPlan_core_coursesInput = {
    plan_code: string
    name_eng: string
    name_th: string
    declared_plans?: declared_plansCreateNestedManyWithoutStudy_plansInput
  }

  export type study_plansUncheckedCreateWithoutPlan_core_coursesInput = {
    id?: number
    plan_code: string
    name_eng: string
    name_th: string
    declared_plans?: declared_plansUncheckedCreateNestedManyWithoutStudy_plansInput
  }

  export type study_plansCreateOrConnectWithoutPlan_core_coursesInput = {
    where: study_plansWhereUniqueInput
    create: XOR<study_plansCreateWithoutPlan_core_coursesInput, study_plansUncheckedCreateWithoutPlan_core_coursesInput>
  }

  export type coursesCreateWithoutPlan_core_coursesInput = {
    code: string
    title: string
    credits: number
    course_offerings?: course_offeringsCreateNestedManyWithoutCoursesInput
  }

  export type coursesUncheckedCreateWithoutPlan_core_coursesInput = {
    id?: number
    code: string
    title: string
    credits: number
    course_offerings?: course_offeringsUncheckedCreateNestedManyWithoutCoursesInput
  }

  export type coursesCreateOrConnectWithoutPlan_core_coursesInput = {
    where: coursesWhereUniqueInput
    create: XOR<coursesCreateWithoutPlan_core_coursesInput, coursesUncheckedCreateWithoutPlan_core_coursesInput>
  }

  export type study_plansUpsertWithoutPlan_core_coursesInput = {
    update: XOR<study_plansUpdateWithoutPlan_core_coursesInput, study_plansUncheckedUpdateWithoutPlan_core_coursesInput>
    create: XOR<study_plansCreateWithoutPlan_core_coursesInput, study_plansUncheckedCreateWithoutPlan_core_coursesInput>
    where?: study_plansWhereInput
  }

  export type study_plansUpdateToOneWithWhereWithoutPlan_core_coursesInput = {
    where?: study_plansWhereInput
    data: XOR<study_plansUpdateWithoutPlan_core_coursesInput, study_plansUncheckedUpdateWithoutPlan_core_coursesInput>
  }

  export type study_plansUpdateWithoutPlan_core_coursesInput = {
    plan_code?: StringFieldUpdateOperationsInput | string
    name_eng?: StringFieldUpdateOperationsInput | string
    name_th?: StringFieldUpdateOperationsInput | string
    declared_plans?: declared_plansUpdateManyWithoutStudy_plansNestedInput
  }

  export type study_plansUncheckedUpdateWithoutPlan_core_coursesInput = {
    id?: IntFieldUpdateOperationsInput | number
    plan_code?: StringFieldUpdateOperationsInput | string
    name_eng?: StringFieldUpdateOperationsInput | string
    name_th?: StringFieldUpdateOperationsInput | string
    declared_plans?: declared_plansUncheckedUpdateManyWithoutStudy_plansNestedInput
  }

  export type coursesUpsertWithoutPlan_core_coursesInput = {
    update: XOR<coursesUpdateWithoutPlan_core_coursesInput, coursesUncheckedUpdateWithoutPlan_core_coursesInput>
    create: XOR<coursesCreateWithoutPlan_core_coursesInput, coursesUncheckedCreateWithoutPlan_core_coursesInput>
    where?: coursesWhereInput
  }

  export type coursesUpdateToOneWithWhereWithoutPlan_core_coursesInput = {
    where?: coursesWhereInput
    data: XOR<coursesUpdateWithoutPlan_core_coursesInput, coursesUncheckedUpdateWithoutPlan_core_coursesInput>
  }

  export type coursesUpdateWithoutPlan_core_coursesInput = {
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
    course_offerings?: course_offeringsUpdateManyWithoutCoursesNestedInput
  }

  export type coursesUncheckedUpdateWithoutPlan_core_coursesInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
    course_offerings?: course_offeringsUncheckedUpdateManyWithoutCoursesNestedInput
  }

  export type semestersCreateWithoutReservation_periodsInput = {
    name: string
    start_date: Date | string
    end_date: Date | string
    course_offerings?: course_offeringsCreateNestedManyWithoutSemestersInput
  }

  export type semestersUncheckedCreateWithoutReservation_periodsInput = {
    id?: number
    name: string
    start_date: Date | string
    end_date: Date | string
    course_offerings?: course_offeringsUncheckedCreateNestedManyWithoutSemestersInput
  }

  export type semestersCreateOrConnectWithoutReservation_periodsInput = {
    where: semestersWhereUniqueInput
    create: XOR<semestersCreateWithoutReservation_periodsInput, semestersUncheckedCreateWithoutReservation_periodsInput>
  }

  export type semestersUpsertWithoutReservation_periodsInput = {
    update: XOR<semestersUpdateWithoutReservation_periodsInput, semestersUncheckedUpdateWithoutReservation_periodsInput>
    create: XOR<semestersCreateWithoutReservation_periodsInput, semestersUncheckedCreateWithoutReservation_periodsInput>
    where?: semestersWhereInput
  }

  export type semestersUpdateToOneWithWhereWithoutReservation_periodsInput = {
    where?: semestersWhereInput
    data: XOR<semestersUpdateWithoutReservation_periodsInput, semestersUncheckedUpdateWithoutReservation_periodsInput>
  }

  export type semestersUpdateWithoutReservation_periodsInput = {
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    course_offerings?: course_offeringsUpdateManyWithoutSemestersNestedInput
  }

  export type semestersUncheckedUpdateWithoutReservation_periodsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    course_offerings?: course_offeringsUncheckedUpdateManyWithoutSemestersNestedInput
  }

  export type course_offeringsCreateWithoutSemestersInput = {
    capacity: number
    courses: coursesCreateNestedOneWithoutCourse_offeringsInput
    course_reservations?: course_reservationsCreateNestedManyWithoutCourse_offeringsInput
  }

  export type course_offeringsUncheckedCreateWithoutSemestersInput = {
    id?: number
    course_id: number
    capacity: number
    course_reservations?: course_reservationsUncheckedCreateNestedManyWithoutCourse_offeringsInput
  }

  export type course_offeringsCreateOrConnectWithoutSemestersInput = {
    where: course_offeringsWhereUniqueInput
    create: XOR<course_offeringsCreateWithoutSemestersInput, course_offeringsUncheckedCreateWithoutSemestersInput>
  }

  export type course_offeringsCreateManySemestersInputEnvelope = {
    data: course_offeringsCreateManySemestersInput | course_offeringsCreateManySemestersInput[]
    skipDuplicates?: boolean
  }

  export type reservation_periodsCreateWithoutSemestersInput = {
    start_datetime: Date | string
    end_datetime: Date | string
    cumulative_credit_limit: number
    is_active?: boolean
  }

  export type reservation_periodsUncheckedCreateWithoutSemestersInput = {
    id?: number
    start_datetime: Date | string
    end_datetime: Date | string
    cumulative_credit_limit: number
    is_active?: boolean
  }

  export type reservation_periodsCreateOrConnectWithoutSemestersInput = {
    where: reservation_periodsWhereUniqueInput
    create: XOR<reservation_periodsCreateWithoutSemestersInput, reservation_periodsUncheckedCreateWithoutSemestersInput>
  }

  export type reservation_periodsCreateManySemestersInputEnvelope = {
    data: reservation_periodsCreateManySemestersInput | reservation_periodsCreateManySemestersInput[]
    skipDuplicates?: boolean
  }

  export type course_offeringsUpsertWithWhereUniqueWithoutSemestersInput = {
    where: course_offeringsWhereUniqueInput
    update: XOR<course_offeringsUpdateWithoutSemestersInput, course_offeringsUncheckedUpdateWithoutSemestersInput>
    create: XOR<course_offeringsCreateWithoutSemestersInput, course_offeringsUncheckedCreateWithoutSemestersInput>
  }

  export type course_offeringsUpdateWithWhereUniqueWithoutSemestersInput = {
    where: course_offeringsWhereUniqueInput
    data: XOR<course_offeringsUpdateWithoutSemestersInput, course_offeringsUncheckedUpdateWithoutSemestersInput>
  }

  export type course_offeringsUpdateManyWithWhereWithoutSemestersInput = {
    where: course_offeringsScalarWhereInput
    data: XOR<course_offeringsUpdateManyMutationInput, course_offeringsUncheckedUpdateManyWithoutSemestersInput>
  }

  export type reservation_periodsUpsertWithWhereUniqueWithoutSemestersInput = {
    where: reservation_periodsWhereUniqueInput
    update: XOR<reservation_periodsUpdateWithoutSemestersInput, reservation_periodsUncheckedUpdateWithoutSemestersInput>
    create: XOR<reservation_periodsCreateWithoutSemestersInput, reservation_periodsUncheckedCreateWithoutSemestersInput>
  }

  export type reservation_periodsUpdateWithWhereUniqueWithoutSemestersInput = {
    where: reservation_periodsWhereUniqueInput
    data: XOR<reservation_periodsUpdateWithoutSemestersInput, reservation_periodsUncheckedUpdateWithoutSemestersInput>
  }

  export type reservation_periodsUpdateManyWithWhereWithoutSemestersInput = {
    where: reservation_periodsScalarWhereInput
    data: XOR<reservation_periodsUpdateManyMutationInput, reservation_periodsUncheckedUpdateManyWithoutSemestersInput>
  }

  export type reservation_periodsScalarWhereInput = {
    AND?: reservation_periodsScalarWhereInput | reservation_periodsScalarWhereInput[]
    OR?: reservation_periodsScalarWhereInput[]
    NOT?: reservation_periodsScalarWhereInput | reservation_periodsScalarWhereInput[]
    id?: IntFilter<"reservation_periods"> | number
    semester_id?: IntFilter<"reservation_periods"> | number
    start_datetime?: DateTimeFilter<"reservation_periods"> | Date | string
    end_datetime?: DateTimeFilter<"reservation_periods"> | Date | string
    cumulative_credit_limit?: IntFilter<"reservation_periods"> | number
    is_active?: BoolFilter<"reservation_periods"> | boolean
  }

  export type course_reservationsCreateManyDeclared_plansInput = {
    course_offering_id: number
    reserved_at?: Date | string
  }

  export type course_reservationsUpdateWithoutDeclared_plansInput = {
    reserved_at?: DateTimeFieldUpdateOperationsInput | Date | string
    course_offerings?: course_offeringsUpdateOneRequiredWithoutCourse_reservationsNestedInput
  }

  export type course_reservationsUncheckedUpdateWithoutDeclared_plansInput = {
    course_offering_id?: IntFieldUpdateOperationsInput | number
    reserved_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type course_reservationsUncheckedUpdateManyWithoutDeclared_plansInput = {
    course_offering_id?: IntFieldUpdateOperationsInput | number
    reserved_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type declared_plansCreateManyStudy_plansInput = {
    student_id: string
    status?: $Enums.declared_plans_status
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type plan_core_coursesCreateManyStudy_plansInput = {
    course_id: number
  }

  export type declared_plansUpdateWithoutStudy_plansInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    status?: Enumdeclared_plans_statusFieldUpdateOperationsInput | $Enums.declared_plans_status
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    course_reservations?: course_reservationsUpdateManyWithoutDeclared_plansNestedInput
  }

  export type declared_plansUncheckedUpdateWithoutStudy_plansInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    status?: Enumdeclared_plans_statusFieldUpdateOperationsInput | $Enums.declared_plans_status
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    course_reservations?: course_reservationsUncheckedUpdateManyWithoutDeclared_plansNestedInput
  }

  export type declared_plansUncheckedUpdateManyWithoutStudy_plansInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    status?: Enumdeclared_plans_statusFieldUpdateOperationsInput | $Enums.declared_plans_status
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type plan_core_coursesUpdateWithoutStudy_plansInput = {
    courses?: coursesUpdateOneRequiredWithoutPlan_core_coursesNestedInput
  }

  export type plan_core_coursesUncheckedUpdateWithoutStudy_plansInput = {
    course_id?: IntFieldUpdateOperationsInput | number
  }

  export type plan_core_coursesUncheckedUpdateManyWithoutStudy_plansInput = {
    course_id?: IntFieldUpdateOperationsInput | number
  }

  export type course_reservationsCreateManyCourse_offeringsInput = {
    student_id: string
    reserved_at?: Date | string
  }

  export type course_reservationsUpdateWithoutCourse_offeringsInput = {
    reserved_at?: DateTimeFieldUpdateOperationsInput | Date | string
    declared_plans?: declared_plansUpdateOneRequiredWithoutCourse_reservationsNestedInput
  }

  export type course_reservationsUncheckedUpdateWithoutCourse_offeringsInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    reserved_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type course_reservationsUncheckedUpdateManyWithoutCourse_offeringsInput = {
    student_id?: StringFieldUpdateOperationsInput | string
    reserved_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type course_offeringsCreateManyCoursesInput = {
    id?: number
    semester_id: number
    capacity: number
  }

  export type plan_core_coursesCreateManyCoursesInput = {
    plan_id: number
  }

  export type course_offeringsUpdateWithoutCoursesInput = {
    capacity?: IntFieldUpdateOperationsInput | number
    semesters?: semestersUpdateOneRequiredWithoutCourse_offeringsNestedInput
    course_reservations?: course_reservationsUpdateManyWithoutCourse_offeringsNestedInput
  }

  export type course_offeringsUncheckedUpdateWithoutCoursesInput = {
    id?: IntFieldUpdateOperationsInput | number
    semester_id?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    course_reservations?: course_reservationsUncheckedUpdateManyWithoutCourse_offeringsNestedInput
  }

  export type course_offeringsUncheckedUpdateManyWithoutCoursesInput = {
    id?: IntFieldUpdateOperationsInput | number
    semester_id?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
  }

  export type plan_core_coursesUpdateWithoutCoursesInput = {
    study_plans?: study_plansUpdateOneRequiredWithoutPlan_core_coursesNestedInput
  }

  export type plan_core_coursesUncheckedUpdateWithoutCoursesInput = {
    plan_id?: IntFieldUpdateOperationsInput | number
  }

  export type plan_core_coursesUncheckedUpdateManyWithoutCoursesInput = {
    plan_id?: IntFieldUpdateOperationsInput | number
  }

  export type course_offeringsCreateManySemestersInput = {
    id?: number
    course_id: number
    capacity: number
  }

  export type reservation_periodsCreateManySemestersInput = {
    id?: number
    start_datetime: Date | string
    end_datetime: Date | string
    cumulative_credit_limit: number
    is_active?: boolean
  }

  export type course_offeringsUpdateWithoutSemestersInput = {
    capacity?: IntFieldUpdateOperationsInput | number
    courses?: coursesUpdateOneRequiredWithoutCourse_offeringsNestedInput
    course_reservations?: course_reservationsUpdateManyWithoutCourse_offeringsNestedInput
  }

  export type course_offeringsUncheckedUpdateWithoutSemestersInput = {
    id?: IntFieldUpdateOperationsInput | number
    course_id?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    course_reservations?: course_reservationsUncheckedUpdateManyWithoutCourse_offeringsNestedInput
  }

  export type course_offeringsUncheckedUpdateManyWithoutSemestersInput = {
    id?: IntFieldUpdateOperationsInput | number
    course_id?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
  }

  export type reservation_periodsUpdateWithoutSemestersInput = {
    start_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    end_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    cumulative_credit_limit?: IntFieldUpdateOperationsInput | number
    is_active?: BoolFieldUpdateOperationsInput | boolean
  }

  export type reservation_periodsUncheckedUpdateWithoutSemestersInput = {
    id?: IntFieldUpdateOperationsInput | number
    start_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    end_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    cumulative_credit_limit?: IntFieldUpdateOperationsInput | number
    is_active?: BoolFieldUpdateOperationsInput | boolean
  }

  export type reservation_periodsUncheckedUpdateManyWithoutSemestersInput = {
    id?: IntFieldUpdateOperationsInput | number
    start_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    end_datetime?: DateTimeFieldUpdateOperationsInput | Date | string
    cumulative_credit_limit?: IntFieldUpdateOperationsInput | number
    is_active?: BoolFieldUpdateOperationsInput | boolean
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}