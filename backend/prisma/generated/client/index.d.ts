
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
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Zone
 * 
 */
export type Zone = $Result.DefaultSelection<Prisma.$ZonePayload>
/**
 * Model CollectionPoint
 * 
 */
export type CollectionPoint = $Result.DefaultSelection<Prisma.$CollectionPointPayload>
/**
 * Model WasteSchedule
 * 
 */
export type WasteSchedule = $Result.DefaultSelection<Prisma.$WasteSchedulePayload>
/**
 * Model Collection
 * 
 */
export type Collection = $Result.DefaultSelection<Prisma.$CollectionPayload>
/**
 * Model RecyclingCenter
 * 
 */
export type RecyclingCenter = $Result.DefaultSelection<Prisma.$RecyclingCenterPayload>
/**
 * Model RecyclingRecord
 * 
 */
export type RecyclingRecord = $Result.DefaultSelection<Prisma.$RecyclingRecordPayload>
/**
 * Model Complaint
 * 
 */
export type Complaint = $Result.DefaultSelection<Prisma.$ComplaintPayload>
/**
 * Model ActivityLog
 * 
 */
export type ActivityLog = $Result.DefaultSelection<Prisma.$ActivityLogPayload>
/**
 * Model SystemSettings
 * 
 */
export type SystemSettings = $Result.DefaultSelection<Prisma.$SystemSettingsPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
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
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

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


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs>;

  /**
   * `prisma.zone`: Exposes CRUD operations for the **Zone** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Zones
    * const zones = await prisma.zone.findMany()
    * ```
    */
  get zone(): Prisma.ZoneDelegate<ExtArgs>;

  /**
   * `prisma.collectionPoint`: Exposes CRUD operations for the **CollectionPoint** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CollectionPoints
    * const collectionPoints = await prisma.collectionPoint.findMany()
    * ```
    */
  get collectionPoint(): Prisma.CollectionPointDelegate<ExtArgs>;

  /**
   * `prisma.wasteSchedule`: Exposes CRUD operations for the **WasteSchedule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WasteSchedules
    * const wasteSchedules = await prisma.wasteSchedule.findMany()
    * ```
    */
  get wasteSchedule(): Prisma.WasteScheduleDelegate<ExtArgs>;

  /**
   * `prisma.collection`: Exposes CRUD operations for the **Collection** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Collections
    * const collections = await prisma.collection.findMany()
    * ```
    */
  get collection(): Prisma.CollectionDelegate<ExtArgs>;

  /**
   * `prisma.recyclingCenter`: Exposes CRUD operations for the **RecyclingCenter** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RecyclingCenters
    * const recyclingCenters = await prisma.recyclingCenter.findMany()
    * ```
    */
  get recyclingCenter(): Prisma.RecyclingCenterDelegate<ExtArgs>;

  /**
   * `prisma.recyclingRecord`: Exposes CRUD operations for the **RecyclingRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RecyclingRecords
    * const recyclingRecords = await prisma.recyclingRecord.findMany()
    * ```
    */
  get recyclingRecord(): Prisma.RecyclingRecordDelegate<ExtArgs>;

  /**
   * `prisma.complaint`: Exposes CRUD operations for the **Complaint** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Complaints
    * const complaints = await prisma.complaint.findMany()
    * ```
    */
  get complaint(): Prisma.ComplaintDelegate<ExtArgs>;

  /**
   * `prisma.activityLog`: Exposes CRUD operations for the **ActivityLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ActivityLogs
    * const activityLogs = await prisma.activityLog.findMany()
    * ```
    */
  get activityLog(): Prisma.ActivityLogDelegate<ExtArgs>;

  /**
   * `prisma.systemSettings`: Exposes CRUD operations for the **SystemSettings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SystemSettings
    * const systemSettings = await prisma.systemSettings.findMany()
    * ```
    */
  get systemSettings(): Prisma.SystemSettingsDelegate<ExtArgs>;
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
  export import NotFoundError = runtime.NotFoundError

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
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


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
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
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
    User: 'User',
    Zone: 'Zone',
    CollectionPoint: 'CollectionPoint',
    WasteSchedule: 'WasteSchedule',
    Collection: 'Collection',
    RecyclingCenter: 'RecyclingCenter',
    RecyclingRecord: 'RecyclingRecord',
    Complaint: 'Complaint',
    ActivityLog: 'ActivityLog',
    SystemSettings: 'SystemSettings'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "user" | "zone" | "collectionPoint" | "wasteSchedule" | "collection" | "recyclingCenter" | "recyclingRecord" | "complaint" | "activityLog" | "systemSettings"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Zone: {
        payload: Prisma.$ZonePayload<ExtArgs>
        fields: Prisma.ZoneFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ZoneFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ZoneFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          findFirst: {
            args: Prisma.ZoneFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ZoneFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          findMany: {
            args: Prisma.ZoneFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>[]
          }
          create: {
            args: Prisma.ZoneCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          createMany: {
            args: Prisma.ZoneCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ZoneCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>[]
          }
          delete: {
            args: Prisma.ZoneDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          update: {
            args: Prisma.ZoneUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          deleteMany: {
            args: Prisma.ZoneDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ZoneUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ZoneUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          aggregate: {
            args: Prisma.ZoneAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateZone>
          }
          groupBy: {
            args: Prisma.ZoneGroupByArgs<ExtArgs>
            result: $Utils.Optional<ZoneGroupByOutputType>[]
          }
          count: {
            args: Prisma.ZoneCountArgs<ExtArgs>
            result: $Utils.Optional<ZoneCountAggregateOutputType> | number
          }
        }
      }
      CollectionPoint: {
        payload: Prisma.$CollectionPointPayload<ExtArgs>
        fields: Prisma.CollectionPointFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CollectionPointFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPointPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CollectionPointFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPointPayload>
          }
          findFirst: {
            args: Prisma.CollectionPointFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPointPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CollectionPointFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPointPayload>
          }
          findMany: {
            args: Prisma.CollectionPointFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPointPayload>[]
          }
          create: {
            args: Prisma.CollectionPointCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPointPayload>
          }
          createMany: {
            args: Prisma.CollectionPointCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CollectionPointCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPointPayload>[]
          }
          delete: {
            args: Prisma.CollectionPointDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPointPayload>
          }
          update: {
            args: Prisma.CollectionPointUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPointPayload>
          }
          deleteMany: {
            args: Prisma.CollectionPointDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CollectionPointUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CollectionPointUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPointPayload>
          }
          aggregate: {
            args: Prisma.CollectionPointAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCollectionPoint>
          }
          groupBy: {
            args: Prisma.CollectionPointGroupByArgs<ExtArgs>
            result: $Utils.Optional<CollectionPointGroupByOutputType>[]
          }
          count: {
            args: Prisma.CollectionPointCountArgs<ExtArgs>
            result: $Utils.Optional<CollectionPointCountAggregateOutputType> | number
          }
        }
      }
      WasteSchedule: {
        payload: Prisma.$WasteSchedulePayload<ExtArgs>
        fields: Prisma.WasteScheduleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WasteScheduleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WasteSchedulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WasteScheduleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WasteSchedulePayload>
          }
          findFirst: {
            args: Prisma.WasteScheduleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WasteSchedulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WasteScheduleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WasteSchedulePayload>
          }
          findMany: {
            args: Prisma.WasteScheduleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WasteSchedulePayload>[]
          }
          create: {
            args: Prisma.WasteScheduleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WasteSchedulePayload>
          }
          createMany: {
            args: Prisma.WasteScheduleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WasteScheduleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WasteSchedulePayload>[]
          }
          delete: {
            args: Prisma.WasteScheduleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WasteSchedulePayload>
          }
          update: {
            args: Prisma.WasteScheduleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WasteSchedulePayload>
          }
          deleteMany: {
            args: Prisma.WasteScheduleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WasteScheduleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WasteScheduleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WasteSchedulePayload>
          }
          aggregate: {
            args: Prisma.WasteScheduleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWasteSchedule>
          }
          groupBy: {
            args: Prisma.WasteScheduleGroupByArgs<ExtArgs>
            result: $Utils.Optional<WasteScheduleGroupByOutputType>[]
          }
          count: {
            args: Prisma.WasteScheduleCountArgs<ExtArgs>
            result: $Utils.Optional<WasteScheduleCountAggregateOutputType> | number
          }
        }
      }
      Collection: {
        payload: Prisma.$CollectionPayload<ExtArgs>
        fields: Prisma.CollectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CollectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CollectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPayload>
          }
          findFirst: {
            args: Prisma.CollectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CollectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPayload>
          }
          findMany: {
            args: Prisma.CollectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPayload>[]
          }
          create: {
            args: Prisma.CollectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPayload>
          }
          createMany: {
            args: Prisma.CollectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CollectionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPayload>[]
          }
          delete: {
            args: Prisma.CollectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPayload>
          }
          update: {
            args: Prisma.CollectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPayload>
          }
          deleteMany: {
            args: Prisma.CollectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CollectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CollectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CollectionPayload>
          }
          aggregate: {
            args: Prisma.CollectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCollection>
          }
          groupBy: {
            args: Prisma.CollectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<CollectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.CollectionCountArgs<ExtArgs>
            result: $Utils.Optional<CollectionCountAggregateOutputType> | number
          }
        }
      }
      RecyclingCenter: {
        payload: Prisma.$RecyclingCenterPayload<ExtArgs>
        fields: Prisma.RecyclingCenterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RecyclingCenterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingCenterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RecyclingCenterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingCenterPayload>
          }
          findFirst: {
            args: Prisma.RecyclingCenterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingCenterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RecyclingCenterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingCenterPayload>
          }
          findMany: {
            args: Prisma.RecyclingCenterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingCenterPayload>[]
          }
          create: {
            args: Prisma.RecyclingCenterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingCenterPayload>
          }
          createMany: {
            args: Prisma.RecyclingCenterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RecyclingCenterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingCenterPayload>[]
          }
          delete: {
            args: Prisma.RecyclingCenterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingCenterPayload>
          }
          update: {
            args: Prisma.RecyclingCenterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingCenterPayload>
          }
          deleteMany: {
            args: Prisma.RecyclingCenterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RecyclingCenterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RecyclingCenterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingCenterPayload>
          }
          aggregate: {
            args: Prisma.RecyclingCenterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRecyclingCenter>
          }
          groupBy: {
            args: Prisma.RecyclingCenterGroupByArgs<ExtArgs>
            result: $Utils.Optional<RecyclingCenterGroupByOutputType>[]
          }
          count: {
            args: Prisma.RecyclingCenterCountArgs<ExtArgs>
            result: $Utils.Optional<RecyclingCenterCountAggregateOutputType> | number
          }
        }
      }
      RecyclingRecord: {
        payload: Prisma.$RecyclingRecordPayload<ExtArgs>
        fields: Prisma.RecyclingRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RecyclingRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RecyclingRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingRecordPayload>
          }
          findFirst: {
            args: Prisma.RecyclingRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RecyclingRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingRecordPayload>
          }
          findMany: {
            args: Prisma.RecyclingRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingRecordPayload>[]
          }
          create: {
            args: Prisma.RecyclingRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingRecordPayload>
          }
          createMany: {
            args: Prisma.RecyclingRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RecyclingRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingRecordPayload>[]
          }
          delete: {
            args: Prisma.RecyclingRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingRecordPayload>
          }
          update: {
            args: Prisma.RecyclingRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingRecordPayload>
          }
          deleteMany: {
            args: Prisma.RecyclingRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RecyclingRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RecyclingRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecyclingRecordPayload>
          }
          aggregate: {
            args: Prisma.RecyclingRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRecyclingRecord>
          }
          groupBy: {
            args: Prisma.RecyclingRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<RecyclingRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.RecyclingRecordCountArgs<ExtArgs>
            result: $Utils.Optional<RecyclingRecordCountAggregateOutputType> | number
          }
        }
      }
      Complaint: {
        payload: Prisma.$ComplaintPayload<ExtArgs>
        fields: Prisma.ComplaintFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ComplaintFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComplaintPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ComplaintFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComplaintPayload>
          }
          findFirst: {
            args: Prisma.ComplaintFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComplaintPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ComplaintFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComplaintPayload>
          }
          findMany: {
            args: Prisma.ComplaintFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComplaintPayload>[]
          }
          create: {
            args: Prisma.ComplaintCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComplaintPayload>
          }
          createMany: {
            args: Prisma.ComplaintCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ComplaintCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComplaintPayload>[]
          }
          delete: {
            args: Prisma.ComplaintDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComplaintPayload>
          }
          update: {
            args: Prisma.ComplaintUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComplaintPayload>
          }
          deleteMany: {
            args: Prisma.ComplaintDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ComplaintUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ComplaintUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComplaintPayload>
          }
          aggregate: {
            args: Prisma.ComplaintAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateComplaint>
          }
          groupBy: {
            args: Prisma.ComplaintGroupByArgs<ExtArgs>
            result: $Utils.Optional<ComplaintGroupByOutputType>[]
          }
          count: {
            args: Prisma.ComplaintCountArgs<ExtArgs>
            result: $Utils.Optional<ComplaintCountAggregateOutputType> | number
          }
        }
      }
      ActivityLog: {
        payload: Prisma.$ActivityLogPayload<ExtArgs>
        fields: Prisma.ActivityLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ActivityLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ActivityLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          findFirst: {
            args: Prisma.ActivityLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ActivityLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          findMany: {
            args: Prisma.ActivityLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>[]
          }
          create: {
            args: Prisma.ActivityLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          createMany: {
            args: Prisma.ActivityLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ActivityLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>[]
          }
          delete: {
            args: Prisma.ActivityLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          update: {
            args: Prisma.ActivityLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          deleteMany: {
            args: Prisma.ActivityLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ActivityLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ActivityLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          aggregate: {
            args: Prisma.ActivityLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateActivityLog>
          }
          groupBy: {
            args: Prisma.ActivityLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<ActivityLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.ActivityLogCountArgs<ExtArgs>
            result: $Utils.Optional<ActivityLogCountAggregateOutputType> | number
          }
        }
      }
      SystemSettings: {
        payload: Prisma.$SystemSettingsPayload<ExtArgs>
        fields: Prisma.SystemSettingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SystemSettingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SystemSettingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          findFirst: {
            args: Prisma.SystemSettingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SystemSettingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          findMany: {
            args: Prisma.SystemSettingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>[]
          }
          create: {
            args: Prisma.SystemSettingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          createMany: {
            args: Prisma.SystemSettingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SystemSettingsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>[]
          }
          delete: {
            args: Prisma.SystemSettingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          update: {
            args: Prisma.SystemSettingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          deleteMany: {
            args: Prisma.SystemSettingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SystemSettingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SystemSettingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          aggregate: {
            args: Prisma.SystemSettingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSystemSettings>
          }
          groupBy: {
            args: Prisma.SystemSettingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<SystemSettingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.SystemSettingsCountArgs<ExtArgs>
            result: $Utils.Optional<SystemSettingsCountAggregateOutputType> | number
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
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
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
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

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

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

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
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    schedulesAssigned: number
    collections: number
    recyclingRecords: number
    complaintsSubmitted: number
    complaintsAssigned: number
    activityLogs: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    schedulesAssigned?: boolean | UserCountOutputTypeCountSchedulesAssignedArgs
    collections?: boolean | UserCountOutputTypeCountCollectionsArgs
    recyclingRecords?: boolean | UserCountOutputTypeCountRecyclingRecordsArgs
    complaintsSubmitted?: boolean | UserCountOutputTypeCountComplaintsSubmittedArgs
    complaintsAssigned?: boolean | UserCountOutputTypeCountComplaintsAssignedArgs
    activityLogs?: boolean | UserCountOutputTypeCountActivityLogsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSchedulesAssignedArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WasteScheduleWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCollectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollectionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRecyclingRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RecyclingRecordWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountComplaintsSubmittedArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ComplaintWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountComplaintsAssignedArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ComplaintWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountActivityLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ActivityLogWhereInput
  }


  /**
   * Count Type ZoneCountOutputType
   */

  export type ZoneCountOutputType = {
    users: number
    collectionPoints: number
    schedules: number
    complaints: number
  }

  export type ZoneCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | ZoneCountOutputTypeCountUsersArgs
    collectionPoints?: boolean | ZoneCountOutputTypeCountCollectionPointsArgs
    schedules?: boolean | ZoneCountOutputTypeCountSchedulesArgs
    complaints?: boolean | ZoneCountOutputTypeCountComplaintsArgs
  }

  // Custom InputTypes
  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneCountOutputType
     */
    select?: ZoneCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeCountCollectionPointsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollectionPointWhereInput
  }

  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeCountSchedulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WasteScheduleWhereInput
  }

  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeCountComplaintsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ComplaintWhereInput
  }


  /**
   * Count Type CollectionPointCountOutputType
   */

  export type CollectionPointCountOutputType = {
    collections: number
  }

  export type CollectionPointCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    collections?: boolean | CollectionPointCountOutputTypeCountCollectionsArgs
  }

  // Custom InputTypes
  /**
   * CollectionPointCountOutputType without action
   */
  export type CollectionPointCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPointCountOutputType
     */
    select?: CollectionPointCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CollectionPointCountOutputType without action
   */
  export type CollectionPointCountOutputTypeCountCollectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollectionWhereInput
  }


  /**
   * Count Type WasteScheduleCountOutputType
   */

  export type WasteScheduleCountOutputType = {
    collections: number
  }

  export type WasteScheduleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    collections?: boolean | WasteScheduleCountOutputTypeCountCollectionsArgs
  }

  // Custom InputTypes
  /**
   * WasteScheduleCountOutputType without action
   */
  export type WasteScheduleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteScheduleCountOutputType
     */
    select?: WasteScheduleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WasteScheduleCountOutputType without action
   */
  export type WasteScheduleCountOutputTypeCountCollectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollectionWhereInput
  }


  /**
   * Count Type RecyclingCenterCountOutputType
   */

  export type RecyclingCenterCountOutputType = {
    recyclingRecords: number
  }

  export type RecyclingCenterCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    recyclingRecords?: boolean | RecyclingCenterCountOutputTypeCountRecyclingRecordsArgs
  }

  // Custom InputTypes
  /**
   * RecyclingCenterCountOutputType without action
   */
  export type RecyclingCenterCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenterCountOutputType
     */
    select?: RecyclingCenterCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RecyclingCenterCountOutputType without action
   */
  export type RecyclingCenterCountOutputTypeCountRecyclingRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RecyclingRecordWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    name: string | null
    role: string | null
    phone: string | null
    address: string | null
    zoneId: string | null
    isActive: boolean | null
    avatarUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    name: string | null
    role: string | null
    phone: string | null
    address: string | null
    zoneId: string | null
    isActive: boolean | null
    avatarUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    name: number
    role: number
    phone: number
    address: number
    zoneId: number
    isActive: number
    avatarUrl: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    role?: true
    phone?: true
    address?: true
    zoneId?: true
    isActive?: true
    avatarUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    role?: true
    phone?: true
    address?: true
    zoneId?: true
    isActive?: true
    avatarUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    role?: true
    phone?: true
    address?: true
    zoneId?: true
    isActive?: true
    avatarUrl?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    password: string
    name: string
    role: string
    phone: string | null
    address: string | null
    zoneId: string | null
    isActive: boolean
    avatarUrl: string | null
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    role?: boolean
    phone?: boolean
    address?: boolean
    zoneId?: boolean
    isActive?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    zone?: boolean | User$zoneArgs<ExtArgs>
    schedulesAssigned?: boolean | User$schedulesAssignedArgs<ExtArgs>
    collections?: boolean | User$collectionsArgs<ExtArgs>
    recyclingRecords?: boolean | User$recyclingRecordsArgs<ExtArgs>
    complaintsSubmitted?: boolean | User$complaintsSubmittedArgs<ExtArgs>
    complaintsAssigned?: boolean | User$complaintsAssignedArgs<ExtArgs>
    activityLogs?: boolean | User$activityLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    role?: boolean
    phone?: boolean
    address?: boolean
    zoneId?: boolean
    isActive?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    zone?: boolean | User$zoneArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    role?: boolean
    phone?: boolean
    address?: boolean
    zoneId?: boolean
    isActive?: boolean
    avatarUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | User$zoneArgs<ExtArgs>
    schedulesAssigned?: boolean | User$schedulesAssignedArgs<ExtArgs>
    collections?: boolean | User$collectionsArgs<ExtArgs>
    recyclingRecords?: boolean | User$recyclingRecordsArgs<ExtArgs>
    complaintsSubmitted?: boolean | User$complaintsSubmittedArgs<ExtArgs>
    complaintsAssigned?: boolean | User$complaintsAssignedArgs<ExtArgs>
    activityLogs?: boolean | User$activityLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | User$zoneArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      zone: Prisma.$ZonePayload<ExtArgs> | null
      schedulesAssigned: Prisma.$WasteSchedulePayload<ExtArgs>[]
      collections: Prisma.$CollectionPayload<ExtArgs>[]
      recyclingRecords: Prisma.$RecyclingRecordPayload<ExtArgs>[]
      complaintsSubmitted: Prisma.$ComplaintPayload<ExtArgs>[]
      complaintsAssigned: Prisma.$ComplaintPayload<ExtArgs>[]
      activityLogs: Prisma.$ActivityLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      password: string
      name: string
      role: string
      phone: string | null
      address: string | null
      zoneId: string | null
      isActive: boolean
      avatarUrl: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    zone<T extends User$zoneArgs<ExtArgs> = {}>(args?: Subset<T, User$zoneArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    schedulesAssigned<T extends User$schedulesAssignedArgs<ExtArgs> = {}>(args?: Subset<T, User$schedulesAssignedArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "findMany"> | Null>
    collections<T extends User$collectionsArgs<ExtArgs> = {}>(args?: Subset<T, User$collectionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "findMany"> | Null>
    recyclingRecords<T extends User$recyclingRecordsArgs<ExtArgs> = {}>(args?: Subset<T, User$recyclingRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "findMany"> | Null>
    complaintsSubmitted<T extends User$complaintsSubmittedArgs<ExtArgs> = {}>(args?: Subset<T, User$complaintsSubmittedArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "findMany"> | Null>
    complaintsAssigned<T extends User$complaintsAssignedArgs<ExtArgs> = {}>(args?: Subset<T, User$complaintsAssignedArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "findMany"> | Null>
    activityLogs<T extends User$activityLogsArgs<ExtArgs> = {}>(args?: Subset<T, User$activityLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the User model
   */ 
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'String'>
    readonly phone: FieldRef<"User", 'String'>
    readonly address: FieldRef<"User", 'String'>
    readonly zoneId: FieldRef<"User", 'String'>
    readonly isActive: FieldRef<"User", 'Boolean'>
    readonly avatarUrl: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
  }

  /**
   * User.zone
   */
  export type User$zoneArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    where?: ZoneWhereInput
  }

  /**
   * User.schedulesAssigned
   */
  export type User$schedulesAssignedArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    where?: WasteScheduleWhereInput
    orderBy?: WasteScheduleOrderByWithRelationInput | WasteScheduleOrderByWithRelationInput[]
    cursor?: WasteScheduleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WasteScheduleScalarFieldEnum | WasteScheduleScalarFieldEnum[]
  }

  /**
   * User.collections
   */
  export type User$collectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    where?: CollectionWhereInput
    orderBy?: CollectionOrderByWithRelationInput | CollectionOrderByWithRelationInput[]
    cursor?: CollectionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CollectionScalarFieldEnum | CollectionScalarFieldEnum[]
  }

  /**
   * User.recyclingRecords
   */
  export type User$recyclingRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    where?: RecyclingRecordWhereInput
    orderBy?: RecyclingRecordOrderByWithRelationInput | RecyclingRecordOrderByWithRelationInput[]
    cursor?: RecyclingRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RecyclingRecordScalarFieldEnum | RecyclingRecordScalarFieldEnum[]
  }

  /**
   * User.complaintsSubmitted
   */
  export type User$complaintsSubmittedArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    where?: ComplaintWhereInput
    orderBy?: ComplaintOrderByWithRelationInput | ComplaintOrderByWithRelationInput[]
    cursor?: ComplaintWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ComplaintScalarFieldEnum | ComplaintScalarFieldEnum[]
  }

  /**
   * User.complaintsAssigned
   */
  export type User$complaintsAssignedArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    where?: ComplaintWhereInput
    orderBy?: ComplaintOrderByWithRelationInput | ComplaintOrderByWithRelationInput[]
    cursor?: ComplaintWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ComplaintScalarFieldEnum | ComplaintScalarFieldEnum[]
  }

  /**
   * User.activityLogs
   */
  export type User$activityLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
    where?: ActivityLogWhereInput
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    cursor?: ActivityLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ActivityLogScalarFieldEnum | ActivityLogScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Zone
   */

  export type AggregateZone = {
    _count: ZoneCountAggregateOutputType | null
    _min: ZoneMinAggregateOutputType | null
    _max: ZoneMaxAggregateOutputType | null
  }

  export type ZoneMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ZoneMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ZoneCountAggregateOutputType = {
    id: number
    name: number
    description: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ZoneMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ZoneMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ZoneCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ZoneAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Zone to aggregate.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Zones
    **/
    _count?: true | ZoneCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ZoneMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ZoneMaxAggregateInputType
  }

  export type GetZoneAggregateType<T extends ZoneAggregateArgs> = {
        [P in keyof T & keyof AggregateZone]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateZone[P]>
      : GetScalarType<T[P], AggregateZone[P]>
  }




  export type ZoneGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ZoneWhereInput
    orderBy?: ZoneOrderByWithAggregationInput | ZoneOrderByWithAggregationInput[]
    by: ZoneScalarFieldEnum[] | ZoneScalarFieldEnum
    having?: ZoneScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ZoneCountAggregateInputType | true
    _min?: ZoneMinAggregateInputType
    _max?: ZoneMaxAggregateInputType
  }

  export type ZoneGroupByOutputType = {
    id: string
    name: string
    description: string | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: ZoneCountAggregateOutputType | null
    _min: ZoneMinAggregateOutputType | null
    _max: ZoneMaxAggregateOutputType | null
  }

  type GetZoneGroupByPayload<T extends ZoneGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ZoneGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ZoneGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ZoneGroupByOutputType[P]>
            : GetScalarType<T[P], ZoneGroupByOutputType[P]>
        }
      >
    >


  export type ZoneSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    users?: boolean | Zone$usersArgs<ExtArgs>
    collectionPoints?: boolean | Zone$collectionPointsArgs<ExtArgs>
    schedules?: boolean | Zone$schedulesArgs<ExtArgs>
    complaints?: boolean | Zone$complaintsArgs<ExtArgs>
    _count?: boolean | ZoneCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["zone"]>

  export type ZoneSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["zone"]>

  export type ZoneSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ZoneInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | Zone$usersArgs<ExtArgs>
    collectionPoints?: boolean | Zone$collectionPointsArgs<ExtArgs>
    schedules?: boolean | Zone$schedulesArgs<ExtArgs>
    complaints?: boolean | Zone$complaintsArgs<ExtArgs>
    _count?: boolean | ZoneCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ZoneIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ZonePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Zone"
    objects: {
      users: Prisma.$UserPayload<ExtArgs>[]
      collectionPoints: Prisma.$CollectionPointPayload<ExtArgs>[]
      schedules: Prisma.$WasteSchedulePayload<ExtArgs>[]
      complaints: Prisma.$ComplaintPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["zone"]>
    composites: {}
  }

  type ZoneGetPayload<S extends boolean | null | undefined | ZoneDefaultArgs> = $Result.GetResult<Prisma.$ZonePayload, S>

  type ZoneCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ZoneFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ZoneCountAggregateInputType | true
    }

  export interface ZoneDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Zone'], meta: { name: 'Zone' } }
    /**
     * Find zero or one Zone that matches the filter.
     * @param {ZoneFindUniqueArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ZoneFindUniqueArgs>(args: SelectSubset<T, ZoneFindUniqueArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Zone that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ZoneFindUniqueOrThrowArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ZoneFindUniqueOrThrowArgs>(args: SelectSubset<T, ZoneFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Zone that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindFirstArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ZoneFindFirstArgs>(args?: SelectSubset<T, ZoneFindFirstArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Zone that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindFirstOrThrowArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ZoneFindFirstOrThrowArgs>(args?: SelectSubset<T, ZoneFindFirstOrThrowArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Zones that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Zones
     * const zones = await prisma.zone.findMany()
     * 
     * // Get first 10 Zones
     * const zones = await prisma.zone.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const zoneWithIdOnly = await prisma.zone.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ZoneFindManyArgs>(args?: SelectSubset<T, ZoneFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Zone.
     * @param {ZoneCreateArgs} args - Arguments to create a Zone.
     * @example
     * // Create one Zone
     * const Zone = await prisma.zone.create({
     *   data: {
     *     // ... data to create a Zone
     *   }
     * })
     * 
     */
    create<T extends ZoneCreateArgs>(args: SelectSubset<T, ZoneCreateArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Zones.
     * @param {ZoneCreateManyArgs} args - Arguments to create many Zones.
     * @example
     * // Create many Zones
     * const zone = await prisma.zone.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ZoneCreateManyArgs>(args?: SelectSubset<T, ZoneCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Zones and returns the data saved in the database.
     * @param {ZoneCreateManyAndReturnArgs} args - Arguments to create many Zones.
     * @example
     * // Create many Zones
     * const zone = await prisma.zone.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Zones and only return the `id`
     * const zoneWithIdOnly = await prisma.zone.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ZoneCreateManyAndReturnArgs>(args?: SelectSubset<T, ZoneCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Zone.
     * @param {ZoneDeleteArgs} args - Arguments to delete one Zone.
     * @example
     * // Delete one Zone
     * const Zone = await prisma.zone.delete({
     *   where: {
     *     // ... filter to delete one Zone
     *   }
     * })
     * 
     */
    delete<T extends ZoneDeleteArgs>(args: SelectSubset<T, ZoneDeleteArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Zone.
     * @param {ZoneUpdateArgs} args - Arguments to update one Zone.
     * @example
     * // Update one Zone
     * const zone = await prisma.zone.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ZoneUpdateArgs>(args: SelectSubset<T, ZoneUpdateArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Zones.
     * @param {ZoneDeleteManyArgs} args - Arguments to filter Zones to delete.
     * @example
     * // Delete a few Zones
     * const { count } = await prisma.zone.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ZoneDeleteManyArgs>(args?: SelectSubset<T, ZoneDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Zones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Zones
     * const zone = await prisma.zone.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ZoneUpdateManyArgs>(args: SelectSubset<T, ZoneUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Zone.
     * @param {ZoneUpsertArgs} args - Arguments to update or create a Zone.
     * @example
     * // Update or create a Zone
     * const zone = await prisma.zone.upsert({
     *   create: {
     *     // ... data to create a Zone
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Zone we want to update
     *   }
     * })
     */
    upsert<T extends ZoneUpsertArgs>(args: SelectSubset<T, ZoneUpsertArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Zones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneCountArgs} args - Arguments to filter Zones to count.
     * @example
     * // Count the number of Zones
     * const count = await prisma.zone.count({
     *   where: {
     *     // ... the filter for the Zones we want to count
     *   }
     * })
    **/
    count<T extends ZoneCountArgs>(
      args?: Subset<T, ZoneCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ZoneCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Zone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ZoneAggregateArgs>(args: Subset<T, ZoneAggregateArgs>): Prisma.PrismaPromise<GetZoneAggregateType<T>>

    /**
     * Group by Zone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneGroupByArgs} args - Group by arguments.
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
      T extends ZoneGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ZoneGroupByArgs['orderBy'] }
        : { orderBy?: ZoneGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ZoneGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetZoneGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Zone model
   */
  readonly fields: ZoneFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Zone.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ZoneClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends Zone$usersArgs<ExtArgs> = {}>(args?: Subset<T, Zone$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany"> | Null>
    collectionPoints<T extends Zone$collectionPointsArgs<ExtArgs> = {}>(args?: Subset<T, Zone$collectionPointsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "findMany"> | Null>
    schedules<T extends Zone$schedulesArgs<ExtArgs> = {}>(args?: Subset<T, Zone$schedulesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "findMany"> | Null>
    complaints<T extends Zone$complaintsArgs<ExtArgs> = {}>(args?: Subset<T, Zone$complaintsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the Zone model
   */ 
  interface ZoneFieldRefs {
    readonly id: FieldRef<"Zone", 'String'>
    readonly name: FieldRef<"Zone", 'String'>
    readonly description: FieldRef<"Zone", 'String'>
    readonly isActive: FieldRef<"Zone", 'Boolean'>
    readonly createdAt: FieldRef<"Zone", 'DateTime'>
    readonly updatedAt: FieldRef<"Zone", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Zone findUnique
   */
  export type ZoneFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone findUniqueOrThrow
   */
  export type ZoneFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone findFirst
   */
  export type ZoneFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Zones.
     */
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone findFirstOrThrow
   */
  export type ZoneFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Zones.
     */
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone findMany
   */
  export type ZoneFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zones to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone create
   */
  export type ZoneCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The data needed to create a Zone.
     */
    data: XOR<ZoneCreateInput, ZoneUncheckedCreateInput>
  }

  /**
   * Zone createMany
   */
  export type ZoneCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Zones.
     */
    data: ZoneCreateManyInput | ZoneCreateManyInput[]
  }

  /**
   * Zone createManyAndReturn
   */
  export type ZoneCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Zones.
     */
    data: ZoneCreateManyInput | ZoneCreateManyInput[]
  }

  /**
   * Zone update
   */
  export type ZoneUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The data needed to update a Zone.
     */
    data: XOR<ZoneUpdateInput, ZoneUncheckedUpdateInput>
    /**
     * Choose, which Zone to update.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone updateMany
   */
  export type ZoneUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Zones.
     */
    data: XOR<ZoneUpdateManyMutationInput, ZoneUncheckedUpdateManyInput>
    /**
     * Filter which Zones to update
     */
    where?: ZoneWhereInput
  }

  /**
   * Zone upsert
   */
  export type ZoneUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The filter to search for the Zone to update in case it exists.
     */
    where: ZoneWhereUniqueInput
    /**
     * In case the Zone found by the `where` argument doesn't exist, create a new Zone with this data.
     */
    create: XOR<ZoneCreateInput, ZoneUncheckedCreateInput>
    /**
     * In case the Zone was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ZoneUpdateInput, ZoneUncheckedUpdateInput>
  }

  /**
   * Zone delete
   */
  export type ZoneDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter which Zone to delete.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone deleteMany
   */
  export type ZoneDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Zones to delete
     */
    where?: ZoneWhereInput
  }

  /**
   * Zone.users
   */
  export type Zone$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Zone.collectionPoints
   */
  export type Zone$collectionPointsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
    where?: CollectionPointWhereInput
    orderBy?: CollectionPointOrderByWithRelationInput | CollectionPointOrderByWithRelationInput[]
    cursor?: CollectionPointWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CollectionPointScalarFieldEnum | CollectionPointScalarFieldEnum[]
  }

  /**
   * Zone.schedules
   */
  export type Zone$schedulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    where?: WasteScheduleWhereInput
    orderBy?: WasteScheduleOrderByWithRelationInput | WasteScheduleOrderByWithRelationInput[]
    cursor?: WasteScheduleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WasteScheduleScalarFieldEnum | WasteScheduleScalarFieldEnum[]
  }

  /**
   * Zone.complaints
   */
  export type Zone$complaintsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    where?: ComplaintWhereInput
    orderBy?: ComplaintOrderByWithRelationInput | ComplaintOrderByWithRelationInput[]
    cursor?: ComplaintWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ComplaintScalarFieldEnum | ComplaintScalarFieldEnum[]
  }

  /**
   * Zone without action
   */
  export type ZoneDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
  }


  /**
   * Model CollectionPoint
   */

  export type AggregateCollectionPoint = {
    _count: CollectionPointCountAggregateOutputType | null
    _avg: CollectionPointAvgAggregateOutputType | null
    _sum: CollectionPointSumAggregateOutputType | null
    _min: CollectionPointMinAggregateOutputType | null
    _max: CollectionPointMaxAggregateOutputType | null
  }

  export type CollectionPointAvgAggregateOutputType = {
    latitude: number | null
    longitude: number | null
  }

  export type CollectionPointSumAggregateOutputType = {
    latitude: number | null
    longitude: number | null
  }

  export type CollectionPointMinAggregateOutputType = {
    id: string | null
    name: string | null
    type: string | null
    address: string | null
    latitude: number | null
    longitude: number | null
    zoneId: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CollectionPointMaxAggregateOutputType = {
    id: string | null
    name: string | null
    type: string | null
    address: string | null
    latitude: number | null
    longitude: number | null
    zoneId: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CollectionPointCountAggregateOutputType = {
    id: number
    name: number
    type: number
    address: number
    latitude: number
    longitude: number
    zoneId: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CollectionPointAvgAggregateInputType = {
    latitude?: true
    longitude?: true
  }

  export type CollectionPointSumAggregateInputType = {
    latitude?: true
    longitude?: true
  }

  export type CollectionPointMinAggregateInputType = {
    id?: true
    name?: true
    type?: true
    address?: true
    latitude?: true
    longitude?: true
    zoneId?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CollectionPointMaxAggregateInputType = {
    id?: true
    name?: true
    type?: true
    address?: true
    latitude?: true
    longitude?: true
    zoneId?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CollectionPointCountAggregateInputType = {
    id?: true
    name?: true
    type?: true
    address?: true
    latitude?: true
    longitude?: true
    zoneId?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CollectionPointAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CollectionPoint to aggregate.
     */
    where?: CollectionPointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionPoints to fetch.
     */
    orderBy?: CollectionPointOrderByWithRelationInput | CollectionPointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CollectionPointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionPoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionPoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CollectionPoints
    **/
    _count?: true | CollectionPointCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CollectionPointAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CollectionPointSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CollectionPointMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CollectionPointMaxAggregateInputType
  }

  export type GetCollectionPointAggregateType<T extends CollectionPointAggregateArgs> = {
        [P in keyof T & keyof AggregateCollectionPoint]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCollectionPoint[P]>
      : GetScalarType<T[P], AggregateCollectionPoint[P]>
  }




  export type CollectionPointGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollectionPointWhereInput
    orderBy?: CollectionPointOrderByWithAggregationInput | CollectionPointOrderByWithAggregationInput[]
    by: CollectionPointScalarFieldEnum[] | CollectionPointScalarFieldEnum
    having?: CollectionPointScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CollectionPointCountAggregateInputType | true
    _avg?: CollectionPointAvgAggregateInputType
    _sum?: CollectionPointSumAggregateInputType
    _min?: CollectionPointMinAggregateInputType
    _max?: CollectionPointMaxAggregateInputType
  }

  export type CollectionPointGroupByOutputType = {
    id: string
    name: string
    type: string
    address: string
    latitude: number | null
    longitude: number | null
    zoneId: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: CollectionPointCountAggregateOutputType | null
    _avg: CollectionPointAvgAggregateOutputType | null
    _sum: CollectionPointSumAggregateOutputType | null
    _min: CollectionPointMinAggregateOutputType | null
    _max: CollectionPointMaxAggregateOutputType | null
  }

  type GetCollectionPointGroupByPayload<T extends CollectionPointGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CollectionPointGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CollectionPointGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CollectionPointGroupByOutputType[P]>
            : GetScalarType<T[P], CollectionPointGroupByOutputType[P]>
        }
      >
    >


  export type CollectionPointSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    address?: boolean
    latitude?: boolean
    longitude?: boolean
    zoneId?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
    collections?: boolean | CollectionPoint$collectionsArgs<ExtArgs>
    _count?: boolean | CollectionPointCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["collectionPoint"]>

  export type CollectionPointSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    address?: boolean
    latitude?: boolean
    longitude?: boolean
    zoneId?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["collectionPoint"]>

  export type CollectionPointSelectScalar = {
    id?: boolean
    name?: boolean
    type?: boolean
    address?: boolean
    latitude?: boolean
    longitude?: boolean
    zoneId?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CollectionPointInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
    collections?: boolean | CollectionPoint$collectionsArgs<ExtArgs>
    _count?: boolean | CollectionPointCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CollectionPointIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }

  export type $CollectionPointPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CollectionPoint"
    objects: {
      zone: Prisma.$ZonePayload<ExtArgs>
      collections: Prisma.$CollectionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      type: string
      address: string
      latitude: number | null
      longitude: number | null
      zoneId: string
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["collectionPoint"]>
    composites: {}
  }

  type CollectionPointGetPayload<S extends boolean | null | undefined | CollectionPointDefaultArgs> = $Result.GetResult<Prisma.$CollectionPointPayload, S>

  type CollectionPointCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CollectionPointFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CollectionPointCountAggregateInputType | true
    }

  export interface CollectionPointDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CollectionPoint'], meta: { name: 'CollectionPoint' } }
    /**
     * Find zero or one CollectionPoint that matches the filter.
     * @param {CollectionPointFindUniqueArgs} args - Arguments to find a CollectionPoint
     * @example
     * // Get one CollectionPoint
     * const collectionPoint = await prisma.collectionPoint.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CollectionPointFindUniqueArgs>(args: SelectSubset<T, CollectionPointFindUniqueArgs<ExtArgs>>): Prisma__CollectionPointClient<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CollectionPoint that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CollectionPointFindUniqueOrThrowArgs} args - Arguments to find a CollectionPoint
     * @example
     * // Get one CollectionPoint
     * const collectionPoint = await prisma.collectionPoint.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CollectionPointFindUniqueOrThrowArgs>(args: SelectSubset<T, CollectionPointFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CollectionPointClient<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CollectionPoint that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionPointFindFirstArgs} args - Arguments to find a CollectionPoint
     * @example
     * // Get one CollectionPoint
     * const collectionPoint = await prisma.collectionPoint.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CollectionPointFindFirstArgs>(args?: SelectSubset<T, CollectionPointFindFirstArgs<ExtArgs>>): Prisma__CollectionPointClient<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CollectionPoint that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionPointFindFirstOrThrowArgs} args - Arguments to find a CollectionPoint
     * @example
     * // Get one CollectionPoint
     * const collectionPoint = await prisma.collectionPoint.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CollectionPointFindFirstOrThrowArgs>(args?: SelectSubset<T, CollectionPointFindFirstOrThrowArgs<ExtArgs>>): Prisma__CollectionPointClient<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CollectionPoints that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionPointFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CollectionPoints
     * const collectionPoints = await prisma.collectionPoint.findMany()
     * 
     * // Get first 10 CollectionPoints
     * const collectionPoints = await prisma.collectionPoint.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const collectionPointWithIdOnly = await prisma.collectionPoint.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CollectionPointFindManyArgs>(args?: SelectSubset<T, CollectionPointFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CollectionPoint.
     * @param {CollectionPointCreateArgs} args - Arguments to create a CollectionPoint.
     * @example
     * // Create one CollectionPoint
     * const CollectionPoint = await prisma.collectionPoint.create({
     *   data: {
     *     // ... data to create a CollectionPoint
     *   }
     * })
     * 
     */
    create<T extends CollectionPointCreateArgs>(args: SelectSubset<T, CollectionPointCreateArgs<ExtArgs>>): Prisma__CollectionPointClient<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CollectionPoints.
     * @param {CollectionPointCreateManyArgs} args - Arguments to create many CollectionPoints.
     * @example
     * // Create many CollectionPoints
     * const collectionPoint = await prisma.collectionPoint.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CollectionPointCreateManyArgs>(args?: SelectSubset<T, CollectionPointCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CollectionPoints and returns the data saved in the database.
     * @param {CollectionPointCreateManyAndReturnArgs} args - Arguments to create many CollectionPoints.
     * @example
     * // Create many CollectionPoints
     * const collectionPoint = await prisma.collectionPoint.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CollectionPoints and only return the `id`
     * const collectionPointWithIdOnly = await prisma.collectionPoint.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CollectionPointCreateManyAndReturnArgs>(args?: SelectSubset<T, CollectionPointCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CollectionPoint.
     * @param {CollectionPointDeleteArgs} args - Arguments to delete one CollectionPoint.
     * @example
     * // Delete one CollectionPoint
     * const CollectionPoint = await prisma.collectionPoint.delete({
     *   where: {
     *     // ... filter to delete one CollectionPoint
     *   }
     * })
     * 
     */
    delete<T extends CollectionPointDeleteArgs>(args: SelectSubset<T, CollectionPointDeleteArgs<ExtArgs>>): Prisma__CollectionPointClient<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CollectionPoint.
     * @param {CollectionPointUpdateArgs} args - Arguments to update one CollectionPoint.
     * @example
     * // Update one CollectionPoint
     * const collectionPoint = await prisma.collectionPoint.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CollectionPointUpdateArgs>(args: SelectSubset<T, CollectionPointUpdateArgs<ExtArgs>>): Prisma__CollectionPointClient<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CollectionPoints.
     * @param {CollectionPointDeleteManyArgs} args - Arguments to filter CollectionPoints to delete.
     * @example
     * // Delete a few CollectionPoints
     * const { count } = await prisma.collectionPoint.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CollectionPointDeleteManyArgs>(args?: SelectSubset<T, CollectionPointDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CollectionPoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionPointUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CollectionPoints
     * const collectionPoint = await prisma.collectionPoint.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CollectionPointUpdateManyArgs>(args: SelectSubset<T, CollectionPointUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CollectionPoint.
     * @param {CollectionPointUpsertArgs} args - Arguments to update or create a CollectionPoint.
     * @example
     * // Update or create a CollectionPoint
     * const collectionPoint = await prisma.collectionPoint.upsert({
     *   create: {
     *     // ... data to create a CollectionPoint
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CollectionPoint we want to update
     *   }
     * })
     */
    upsert<T extends CollectionPointUpsertArgs>(args: SelectSubset<T, CollectionPointUpsertArgs<ExtArgs>>): Prisma__CollectionPointClient<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CollectionPoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionPointCountArgs} args - Arguments to filter CollectionPoints to count.
     * @example
     * // Count the number of CollectionPoints
     * const count = await prisma.collectionPoint.count({
     *   where: {
     *     // ... the filter for the CollectionPoints we want to count
     *   }
     * })
    **/
    count<T extends CollectionPointCountArgs>(
      args?: Subset<T, CollectionPointCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CollectionPointCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CollectionPoint.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionPointAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CollectionPointAggregateArgs>(args: Subset<T, CollectionPointAggregateArgs>): Prisma.PrismaPromise<GetCollectionPointAggregateType<T>>

    /**
     * Group by CollectionPoint.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionPointGroupByArgs} args - Group by arguments.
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
      T extends CollectionPointGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CollectionPointGroupByArgs['orderBy'] }
        : { orderBy?: CollectionPointGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CollectionPointGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCollectionPointGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CollectionPoint model
   */
  readonly fields: CollectionPointFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CollectionPoint.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CollectionPointClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    zone<T extends ZoneDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ZoneDefaultArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    collections<T extends CollectionPoint$collectionsArgs<ExtArgs> = {}>(args?: Subset<T, CollectionPoint$collectionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the CollectionPoint model
   */ 
  interface CollectionPointFieldRefs {
    readonly id: FieldRef<"CollectionPoint", 'String'>
    readonly name: FieldRef<"CollectionPoint", 'String'>
    readonly type: FieldRef<"CollectionPoint", 'String'>
    readonly address: FieldRef<"CollectionPoint", 'String'>
    readonly latitude: FieldRef<"CollectionPoint", 'Float'>
    readonly longitude: FieldRef<"CollectionPoint", 'Float'>
    readonly zoneId: FieldRef<"CollectionPoint", 'String'>
    readonly isActive: FieldRef<"CollectionPoint", 'Boolean'>
    readonly createdAt: FieldRef<"CollectionPoint", 'DateTime'>
    readonly updatedAt: FieldRef<"CollectionPoint", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CollectionPoint findUnique
   */
  export type CollectionPointFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
    /**
     * Filter, which CollectionPoint to fetch.
     */
    where: CollectionPointWhereUniqueInput
  }

  /**
   * CollectionPoint findUniqueOrThrow
   */
  export type CollectionPointFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
    /**
     * Filter, which CollectionPoint to fetch.
     */
    where: CollectionPointWhereUniqueInput
  }

  /**
   * CollectionPoint findFirst
   */
  export type CollectionPointFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
    /**
     * Filter, which CollectionPoint to fetch.
     */
    where?: CollectionPointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionPoints to fetch.
     */
    orderBy?: CollectionPointOrderByWithRelationInput | CollectionPointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CollectionPoints.
     */
    cursor?: CollectionPointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionPoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionPoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CollectionPoints.
     */
    distinct?: CollectionPointScalarFieldEnum | CollectionPointScalarFieldEnum[]
  }

  /**
   * CollectionPoint findFirstOrThrow
   */
  export type CollectionPointFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
    /**
     * Filter, which CollectionPoint to fetch.
     */
    where?: CollectionPointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionPoints to fetch.
     */
    orderBy?: CollectionPointOrderByWithRelationInput | CollectionPointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CollectionPoints.
     */
    cursor?: CollectionPointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionPoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionPoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CollectionPoints.
     */
    distinct?: CollectionPointScalarFieldEnum | CollectionPointScalarFieldEnum[]
  }

  /**
   * CollectionPoint findMany
   */
  export type CollectionPointFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
    /**
     * Filter, which CollectionPoints to fetch.
     */
    where?: CollectionPointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CollectionPoints to fetch.
     */
    orderBy?: CollectionPointOrderByWithRelationInput | CollectionPointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CollectionPoints.
     */
    cursor?: CollectionPointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CollectionPoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CollectionPoints.
     */
    skip?: number
    distinct?: CollectionPointScalarFieldEnum | CollectionPointScalarFieldEnum[]
  }

  /**
   * CollectionPoint create
   */
  export type CollectionPointCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
    /**
     * The data needed to create a CollectionPoint.
     */
    data: XOR<CollectionPointCreateInput, CollectionPointUncheckedCreateInput>
  }

  /**
   * CollectionPoint createMany
   */
  export type CollectionPointCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CollectionPoints.
     */
    data: CollectionPointCreateManyInput | CollectionPointCreateManyInput[]
  }

  /**
   * CollectionPoint createManyAndReturn
   */
  export type CollectionPointCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CollectionPoints.
     */
    data: CollectionPointCreateManyInput | CollectionPointCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CollectionPoint update
   */
  export type CollectionPointUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
    /**
     * The data needed to update a CollectionPoint.
     */
    data: XOR<CollectionPointUpdateInput, CollectionPointUncheckedUpdateInput>
    /**
     * Choose, which CollectionPoint to update.
     */
    where: CollectionPointWhereUniqueInput
  }

  /**
   * CollectionPoint updateMany
   */
  export type CollectionPointUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CollectionPoints.
     */
    data: XOR<CollectionPointUpdateManyMutationInput, CollectionPointUncheckedUpdateManyInput>
    /**
     * Filter which CollectionPoints to update
     */
    where?: CollectionPointWhereInput
  }

  /**
   * CollectionPoint upsert
   */
  export type CollectionPointUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
    /**
     * The filter to search for the CollectionPoint to update in case it exists.
     */
    where: CollectionPointWhereUniqueInput
    /**
     * In case the CollectionPoint found by the `where` argument doesn't exist, create a new CollectionPoint with this data.
     */
    create: XOR<CollectionPointCreateInput, CollectionPointUncheckedCreateInput>
    /**
     * In case the CollectionPoint was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CollectionPointUpdateInput, CollectionPointUncheckedUpdateInput>
  }

  /**
   * CollectionPoint delete
   */
  export type CollectionPointDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
    /**
     * Filter which CollectionPoint to delete.
     */
    where: CollectionPointWhereUniqueInput
  }

  /**
   * CollectionPoint deleteMany
   */
  export type CollectionPointDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CollectionPoints to delete
     */
    where?: CollectionPointWhereInput
  }

  /**
   * CollectionPoint.collections
   */
  export type CollectionPoint$collectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    where?: CollectionWhereInput
    orderBy?: CollectionOrderByWithRelationInput | CollectionOrderByWithRelationInput[]
    cursor?: CollectionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CollectionScalarFieldEnum | CollectionScalarFieldEnum[]
  }

  /**
   * CollectionPoint without action
   */
  export type CollectionPointDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CollectionPoint
     */
    select?: CollectionPointSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionPointInclude<ExtArgs> | null
  }


  /**
   * Model WasteSchedule
   */

  export type AggregateWasteSchedule = {
    _count: WasteScheduleCountAggregateOutputType | null
    _min: WasteScheduleMinAggregateOutputType | null
    _max: WasteScheduleMaxAggregateOutputType | null
  }

  export type WasteScheduleMinAggregateOutputType = {
    id: string | null
    date: Date | null
    wasteType: string | null
    status: string | null
    zoneId: string | null
    collectorId: string | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WasteScheduleMaxAggregateOutputType = {
    id: string | null
    date: Date | null
    wasteType: string | null
    status: string | null
    zoneId: string | null
    collectorId: string | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WasteScheduleCountAggregateOutputType = {
    id: number
    date: number
    wasteType: number
    status: number
    zoneId: number
    collectorId: number
    notes: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WasteScheduleMinAggregateInputType = {
    id?: true
    date?: true
    wasteType?: true
    status?: true
    zoneId?: true
    collectorId?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WasteScheduleMaxAggregateInputType = {
    id?: true
    date?: true
    wasteType?: true
    status?: true
    zoneId?: true
    collectorId?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WasteScheduleCountAggregateInputType = {
    id?: true
    date?: true
    wasteType?: true
    status?: true
    zoneId?: true
    collectorId?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WasteScheduleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WasteSchedule to aggregate.
     */
    where?: WasteScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WasteSchedules to fetch.
     */
    orderBy?: WasteScheduleOrderByWithRelationInput | WasteScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WasteScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WasteSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WasteSchedules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WasteSchedules
    **/
    _count?: true | WasteScheduleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WasteScheduleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WasteScheduleMaxAggregateInputType
  }

  export type GetWasteScheduleAggregateType<T extends WasteScheduleAggregateArgs> = {
        [P in keyof T & keyof AggregateWasteSchedule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWasteSchedule[P]>
      : GetScalarType<T[P], AggregateWasteSchedule[P]>
  }




  export type WasteScheduleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WasteScheduleWhereInput
    orderBy?: WasteScheduleOrderByWithAggregationInput | WasteScheduleOrderByWithAggregationInput[]
    by: WasteScheduleScalarFieldEnum[] | WasteScheduleScalarFieldEnum
    having?: WasteScheduleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WasteScheduleCountAggregateInputType | true
    _min?: WasteScheduleMinAggregateInputType
    _max?: WasteScheduleMaxAggregateInputType
  }

  export type WasteScheduleGroupByOutputType = {
    id: string
    date: Date
    wasteType: string
    status: string
    zoneId: string
    collectorId: string | null
    notes: string | null
    createdAt: Date
    updatedAt: Date
    _count: WasteScheduleCountAggregateOutputType | null
    _min: WasteScheduleMinAggregateOutputType | null
    _max: WasteScheduleMaxAggregateOutputType | null
  }

  type GetWasteScheduleGroupByPayload<T extends WasteScheduleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WasteScheduleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WasteScheduleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WasteScheduleGroupByOutputType[P]>
            : GetScalarType<T[P], WasteScheduleGroupByOutputType[P]>
        }
      >
    >


  export type WasteScheduleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    wasteType?: boolean
    status?: boolean
    zoneId?: boolean
    collectorId?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
    collector?: boolean | WasteSchedule$collectorArgs<ExtArgs>
    collections?: boolean | WasteSchedule$collectionsArgs<ExtArgs>
    _count?: boolean | WasteScheduleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["wasteSchedule"]>

  export type WasteScheduleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    wasteType?: boolean
    status?: boolean
    zoneId?: boolean
    collectorId?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
    collector?: boolean | WasteSchedule$collectorArgs<ExtArgs>
  }, ExtArgs["result"]["wasteSchedule"]>

  export type WasteScheduleSelectScalar = {
    id?: boolean
    date?: boolean
    wasteType?: boolean
    status?: boolean
    zoneId?: boolean
    collectorId?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WasteScheduleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
    collector?: boolean | WasteSchedule$collectorArgs<ExtArgs>
    collections?: boolean | WasteSchedule$collectionsArgs<ExtArgs>
    _count?: boolean | WasteScheduleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type WasteScheduleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
    collector?: boolean | WasteSchedule$collectorArgs<ExtArgs>
  }

  export type $WasteSchedulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WasteSchedule"
    objects: {
      zone: Prisma.$ZonePayload<ExtArgs>
      collector: Prisma.$UserPayload<ExtArgs> | null
      collections: Prisma.$CollectionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      date: Date
      wasteType: string
      status: string
      zoneId: string
      collectorId: string | null
      notes: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["wasteSchedule"]>
    composites: {}
  }

  type WasteScheduleGetPayload<S extends boolean | null | undefined | WasteScheduleDefaultArgs> = $Result.GetResult<Prisma.$WasteSchedulePayload, S>

  type WasteScheduleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<WasteScheduleFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: WasteScheduleCountAggregateInputType | true
    }

  export interface WasteScheduleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WasteSchedule'], meta: { name: 'WasteSchedule' } }
    /**
     * Find zero or one WasteSchedule that matches the filter.
     * @param {WasteScheduleFindUniqueArgs} args - Arguments to find a WasteSchedule
     * @example
     * // Get one WasteSchedule
     * const wasteSchedule = await prisma.wasteSchedule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WasteScheduleFindUniqueArgs>(args: SelectSubset<T, WasteScheduleFindUniqueArgs<ExtArgs>>): Prisma__WasteScheduleClient<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one WasteSchedule that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {WasteScheduleFindUniqueOrThrowArgs} args - Arguments to find a WasteSchedule
     * @example
     * // Get one WasteSchedule
     * const wasteSchedule = await prisma.wasteSchedule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WasteScheduleFindUniqueOrThrowArgs>(args: SelectSubset<T, WasteScheduleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WasteScheduleClient<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first WasteSchedule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WasteScheduleFindFirstArgs} args - Arguments to find a WasteSchedule
     * @example
     * // Get one WasteSchedule
     * const wasteSchedule = await prisma.wasteSchedule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WasteScheduleFindFirstArgs>(args?: SelectSubset<T, WasteScheduleFindFirstArgs<ExtArgs>>): Prisma__WasteScheduleClient<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first WasteSchedule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WasteScheduleFindFirstOrThrowArgs} args - Arguments to find a WasteSchedule
     * @example
     * // Get one WasteSchedule
     * const wasteSchedule = await prisma.wasteSchedule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WasteScheduleFindFirstOrThrowArgs>(args?: SelectSubset<T, WasteScheduleFindFirstOrThrowArgs<ExtArgs>>): Prisma__WasteScheduleClient<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more WasteSchedules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WasteScheduleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WasteSchedules
     * const wasteSchedules = await prisma.wasteSchedule.findMany()
     * 
     * // Get first 10 WasteSchedules
     * const wasteSchedules = await prisma.wasteSchedule.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const wasteScheduleWithIdOnly = await prisma.wasteSchedule.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WasteScheduleFindManyArgs>(args?: SelectSubset<T, WasteScheduleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a WasteSchedule.
     * @param {WasteScheduleCreateArgs} args - Arguments to create a WasteSchedule.
     * @example
     * // Create one WasteSchedule
     * const WasteSchedule = await prisma.wasteSchedule.create({
     *   data: {
     *     // ... data to create a WasteSchedule
     *   }
     * })
     * 
     */
    create<T extends WasteScheduleCreateArgs>(args: SelectSubset<T, WasteScheduleCreateArgs<ExtArgs>>): Prisma__WasteScheduleClient<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many WasteSchedules.
     * @param {WasteScheduleCreateManyArgs} args - Arguments to create many WasteSchedules.
     * @example
     * // Create many WasteSchedules
     * const wasteSchedule = await prisma.wasteSchedule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WasteScheduleCreateManyArgs>(args?: SelectSubset<T, WasteScheduleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WasteSchedules and returns the data saved in the database.
     * @param {WasteScheduleCreateManyAndReturnArgs} args - Arguments to create many WasteSchedules.
     * @example
     * // Create many WasteSchedules
     * const wasteSchedule = await prisma.wasteSchedule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WasteSchedules and only return the `id`
     * const wasteScheduleWithIdOnly = await prisma.wasteSchedule.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WasteScheduleCreateManyAndReturnArgs>(args?: SelectSubset<T, WasteScheduleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a WasteSchedule.
     * @param {WasteScheduleDeleteArgs} args - Arguments to delete one WasteSchedule.
     * @example
     * // Delete one WasteSchedule
     * const WasteSchedule = await prisma.wasteSchedule.delete({
     *   where: {
     *     // ... filter to delete one WasteSchedule
     *   }
     * })
     * 
     */
    delete<T extends WasteScheduleDeleteArgs>(args: SelectSubset<T, WasteScheduleDeleteArgs<ExtArgs>>): Prisma__WasteScheduleClient<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one WasteSchedule.
     * @param {WasteScheduleUpdateArgs} args - Arguments to update one WasteSchedule.
     * @example
     * // Update one WasteSchedule
     * const wasteSchedule = await prisma.wasteSchedule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WasteScheduleUpdateArgs>(args: SelectSubset<T, WasteScheduleUpdateArgs<ExtArgs>>): Prisma__WasteScheduleClient<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more WasteSchedules.
     * @param {WasteScheduleDeleteManyArgs} args - Arguments to filter WasteSchedules to delete.
     * @example
     * // Delete a few WasteSchedules
     * const { count } = await prisma.wasteSchedule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WasteScheduleDeleteManyArgs>(args?: SelectSubset<T, WasteScheduleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WasteSchedules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WasteScheduleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WasteSchedules
     * const wasteSchedule = await prisma.wasteSchedule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WasteScheduleUpdateManyArgs>(args: SelectSubset<T, WasteScheduleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WasteSchedule.
     * @param {WasteScheduleUpsertArgs} args - Arguments to update or create a WasteSchedule.
     * @example
     * // Update or create a WasteSchedule
     * const wasteSchedule = await prisma.wasteSchedule.upsert({
     *   create: {
     *     // ... data to create a WasteSchedule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WasteSchedule we want to update
     *   }
     * })
     */
    upsert<T extends WasteScheduleUpsertArgs>(args: SelectSubset<T, WasteScheduleUpsertArgs<ExtArgs>>): Prisma__WasteScheduleClient<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of WasteSchedules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WasteScheduleCountArgs} args - Arguments to filter WasteSchedules to count.
     * @example
     * // Count the number of WasteSchedules
     * const count = await prisma.wasteSchedule.count({
     *   where: {
     *     // ... the filter for the WasteSchedules we want to count
     *   }
     * })
    **/
    count<T extends WasteScheduleCountArgs>(
      args?: Subset<T, WasteScheduleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WasteScheduleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WasteSchedule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WasteScheduleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends WasteScheduleAggregateArgs>(args: Subset<T, WasteScheduleAggregateArgs>): Prisma.PrismaPromise<GetWasteScheduleAggregateType<T>>

    /**
     * Group by WasteSchedule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WasteScheduleGroupByArgs} args - Group by arguments.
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
      T extends WasteScheduleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WasteScheduleGroupByArgs['orderBy'] }
        : { orderBy?: WasteScheduleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, WasteScheduleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWasteScheduleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WasteSchedule model
   */
  readonly fields: WasteScheduleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WasteSchedule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WasteScheduleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    zone<T extends ZoneDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ZoneDefaultArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    collector<T extends WasteSchedule$collectorArgs<ExtArgs> = {}>(args?: Subset<T, WasteSchedule$collectorArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    collections<T extends WasteSchedule$collectionsArgs<ExtArgs> = {}>(args?: Subset<T, WasteSchedule$collectionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the WasteSchedule model
   */ 
  interface WasteScheduleFieldRefs {
    readonly id: FieldRef<"WasteSchedule", 'String'>
    readonly date: FieldRef<"WasteSchedule", 'DateTime'>
    readonly wasteType: FieldRef<"WasteSchedule", 'String'>
    readonly status: FieldRef<"WasteSchedule", 'String'>
    readonly zoneId: FieldRef<"WasteSchedule", 'String'>
    readonly collectorId: FieldRef<"WasteSchedule", 'String'>
    readonly notes: FieldRef<"WasteSchedule", 'String'>
    readonly createdAt: FieldRef<"WasteSchedule", 'DateTime'>
    readonly updatedAt: FieldRef<"WasteSchedule", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WasteSchedule findUnique
   */
  export type WasteScheduleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    /**
     * Filter, which WasteSchedule to fetch.
     */
    where: WasteScheduleWhereUniqueInput
  }

  /**
   * WasteSchedule findUniqueOrThrow
   */
  export type WasteScheduleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    /**
     * Filter, which WasteSchedule to fetch.
     */
    where: WasteScheduleWhereUniqueInput
  }

  /**
   * WasteSchedule findFirst
   */
  export type WasteScheduleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    /**
     * Filter, which WasteSchedule to fetch.
     */
    where?: WasteScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WasteSchedules to fetch.
     */
    orderBy?: WasteScheduleOrderByWithRelationInput | WasteScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WasteSchedules.
     */
    cursor?: WasteScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WasteSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WasteSchedules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WasteSchedules.
     */
    distinct?: WasteScheduleScalarFieldEnum | WasteScheduleScalarFieldEnum[]
  }

  /**
   * WasteSchedule findFirstOrThrow
   */
  export type WasteScheduleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    /**
     * Filter, which WasteSchedule to fetch.
     */
    where?: WasteScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WasteSchedules to fetch.
     */
    orderBy?: WasteScheduleOrderByWithRelationInput | WasteScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WasteSchedules.
     */
    cursor?: WasteScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WasteSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WasteSchedules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WasteSchedules.
     */
    distinct?: WasteScheduleScalarFieldEnum | WasteScheduleScalarFieldEnum[]
  }

  /**
   * WasteSchedule findMany
   */
  export type WasteScheduleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    /**
     * Filter, which WasteSchedules to fetch.
     */
    where?: WasteScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WasteSchedules to fetch.
     */
    orderBy?: WasteScheduleOrderByWithRelationInput | WasteScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WasteSchedules.
     */
    cursor?: WasteScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WasteSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WasteSchedules.
     */
    skip?: number
    distinct?: WasteScheduleScalarFieldEnum | WasteScheduleScalarFieldEnum[]
  }

  /**
   * WasteSchedule create
   */
  export type WasteScheduleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    /**
     * The data needed to create a WasteSchedule.
     */
    data: XOR<WasteScheduleCreateInput, WasteScheduleUncheckedCreateInput>
  }

  /**
   * WasteSchedule createMany
   */
  export type WasteScheduleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WasteSchedules.
     */
    data: WasteScheduleCreateManyInput | WasteScheduleCreateManyInput[]
  }

  /**
   * WasteSchedule createManyAndReturn
   */
  export type WasteScheduleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many WasteSchedules.
     */
    data: WasteScheduleCreateManyInput | WasteScheduleCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WasteSchedule update
   */
  export type WasteScheduleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    /**
     * The data needed to update a WasteSchedule.
     */
    data: XOR<WasteScheduleUpdateInput, WasteScheduleUncheckedUpdateInput>
    /**
     * Choose, which WasteSchedule to update.
     */
    where: WasteScheduleWhereUniqueInput
  }

  /**
   * WasteSchedule updateMany
   */
  export type WasteScheduleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WasteSchedules.
     */
    data: XOR<WasteScheduleUpdateManyMutationInput, WasteScheduleUncheckedUpdateManyInput>
    /**
     * Filter which WasteSchedules to update
     */
    where?: WasteScheduleWhereInput
  }

  /**
   * WasteSchedule upsert
   */
  export type WasteScheduleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    /**
     * The filter to search for the WasteSchedule to update in case it exists.
     */
    where: WasteScheduleWhereUniqueInput
    /**
     * In case the WasteSchedule found by the `where` argument doesn't exist, create a new WasteSchedule with this data.
     */
    create: XOR<WasteScheduleCreateInput, WasteScheduleUncheckedCreateInput>
    /**
     * In case the WasteSchedule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WasteScheduleUpdateInput, WasteScheduleUncheckedUpdateInput>
  }

  /**
   * WasteSchedule delete
   */
  export type WasteScheduleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    /**
     * Filter which WasteSchedule to delete.
     */
    where: WasteScheduleWhereUniqueInput
  }

  /**
   * WasteSchedule deleteMany
   */
  export type WasteScheduleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WasteSchedules to delete
     */
    where?: WasteScheduleWhereInput
  }

  /**
   * WasteSchedule.collector
   */
  export type WasteSchedule$collectorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * WasteSchedule.collections
   */
  export type WasteSchedule$collectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    where?: CollectionWhereInput
    orderBy?: CollectionOrderByWithRelationInput | CollectionOrderByWithRelationInput[]
    cursor?: CollectionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CollectionScalarFieldEnum | CollectionScalarFieldEnum[]
  }

  /**
   * WasteSchedule without action
   */
  export type WasteScheduleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
  }


  /**
   * Model Collection
   */

  export type AggregateCollection = {
    _count: CollectionCountAggregateOutputType | null
    _avg: CollectionAvgAggregateOutputType | null
    _sum: CollectionSumAggregateOutputType | null
    _min: CollectionMinAggregateOutputType | null
    _max: CollectionMaxAggregateOutputType | null
  }

  export type CollectionAvgAggregateOutputType = {
    quantity: number | null
  }

  export type CollectionSumAggregateOutputType = {
    quantity: number | null
  }

  export type CollectionMinAggregateOutputType = {
    id: string | null
    scheduleId: string | null
    collectionPointId: string | null
    collectorId: string | null
    status: string | null
    wasteType: string | null
    quantity: number | null
    unit: string | null
    remarks: string | null
    collectedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CollectionMaxAggregateOutputType = {
    id: string | null
    scheduleId: string | null
    collectionPointId: string | null
    collectorId: string | null
    status: string | null
    wasteType: string | null
    quantity: number | null
    unit: string | null
    remarks: string | null
    collectedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CollectionCountAggregateOutputType = {
    id: number
    scheduleId: number
    collectionPointId: number
    collectorId: number
    status: number
    wasteType: number
    quantity: number
    unit: number
    remarks: number
    collectedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CollectionAvgAggregateInputType = {
    quantity?: true
  }

  export type CollectionSumAggregateInputType = {
    quantity?: true
  }

  export type CollectionMinAggregateInputType = {
    id?: true
    scheduleId?: true
    collectionPointId?: true
    collectorId?: true
    status?: true
    wasteType?: true
    quantity?: true
    unit?: true
    remarks?: true
    collectedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CollectionMaxAggregateInputType = {
    id?: true
    scheduleId?: true
    collectionPointId?: true
    collectorId?: true
    status?: true
    wasteType?: true
    quantity?: true
    unit?: true
    remarks?: true
    collectedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CollectionCountAggregateInputType = {
    id?: true
    scheduleId?: true
    collectionPointId?: true
    collectorId?: true
    status?: true
    wasteType?: true
    quantity?: true
    unit?: true
    remarks?: true
    collectedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CollectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Collection to aggregate.
     */
    where?: CollectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Collections to fetch.
     */
    orderBy?: CollectionOrderByWithRelationInput | CollectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CollectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Collections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Collections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Collections
    **/
    _count?: true | CollectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CollectionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CollectionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CollectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CollectionMaxAggregateInputType
  }

  export type GetCollectionAggregateType<T extends CollectionAggregateArgs> = {
        [P in keyof T & keyof AggregateCollection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCollection[P]>
      : GetScalarType<T[P], AggregateCollection[P]>
  }




  export type CollectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CollectionWhereInput
    orderBy?: CollectionOrderByWithAggregationInput | CollectionOrderByWithAggregationInput[]
    by: CollectionScalarFieldEnum[] | CollectionScalarFieldEnum
    having?: CollectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CollectionCountAggregateInputType | true
    _avg?: CollectionAvgAggregateInputType
    _sum?: CollectionSumAggregateInputType
    _min?: CollectionMinAggregateInputType
    _max?: CollectionMaxAggregateInputType
  }

  export type CollectionGroupByOutputType = {
    id: string
    scheduleId: string | null
    collectionPointId: string
    collectorId: string
    status: string
    wasteType: string
    quantity: number | null
    unit: string
    remarks: string | null
    collectedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: CollectionCountAggregateOutputType | null
    _avg: CollectionAvgAggregateOutputType | null
    _sum: CollectionSumAggregateOutputType | null
    _min: CollectionMinAggregateOutputType | null
    _max: CollectionMaxAggregateOutputType | null
  }

  type GetCollectionGroupByPayload<T extends CollectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CollectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CollectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CollectionGroupByOutputType[P]>
            : GetScalarType<T[P], CollectionGroupByOutputType[P]>
        }
      >
    >


  export type CollectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scheduleId?: boolean
    collectionPointId?: boolean
    collectorId?: boolean
    status?: boolean
    wasteType?: boolean
    quantity?: boolean
    unit?: boolean
    remarks?: boolean
    collectedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    schedule?: boolean | Collection$scheduleArgs<ExtArgs>
    collectionPoint?: boolean | CollectionPointDefaultArgs<ExtArgs>
    collector?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["collection"]>

  export type CollectionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scheduleId?: boolean
    collectionPointId?: boolean
    collectorId?: boolean
    status?: boolean
    wasteType?: boolean
    quantity?: boolean
    unit?: boolean
    remarks?: boolean
    collectedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    schedule?: boolean | Collection$scheduleArgs<ExtArgs>
    collectionPoint?: boolean | CollectionPointDefaultArgs<ExtArgs>
    collector?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["collection"]>

  export type CollectionSelectScalar = {
    id?: boolean
    scheduleId?: boolean
    collectionPointId?: boolean
    collectorId?: boolean
    status?: boolean
    wasteType?: boolean
    quantity?: boolean
    unit?: boolean
    remarks?: boolean
    collectedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CollectionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    schedule?: boolean | Collection$scheduleArgs<ExtArgs>
    collectionPoint?: boolean | CollectionPointDefaultArgs<ExtArgs>
    collector?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type CollectionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    schedule?: boolean | Collection$scheduleArgs<ExtArgs>
    collectionPoint?: boolean | CollectionPointDefaultArgs<ExtArgs>
    collector?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $CollectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Collection"
    objects: {
      schedule: Prisma.$WasteSchedulePayload<ExtArgs> | null
      collectionPoint: Prisma.$CollectionPointPayload<ExtArgs>
      collector: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      scheduleId: string | null
      collectionPointId: string
      collectorId: string
      status: string
      wasteType: string
      quantity: number | null
      unit: string
      remarks: string | null
      collectedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["collection"]>
    composites: {}
  }

  type CollectionGetPayload<S extends boolean | null | undefined | CollectionDefaultArgs> = $Result.GetResult<Prisma.$CollectionPayload, S>

  type CollectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CollectionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CollectionCountAggregateInputType | true
    }

  export interface CollectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Collection'], meta: { name: 'Collection' } }
    /**
     * Find zero or one Collection that matches the filter.
     * @param {CollectionFindUniqueArgs} args - Arguments to find a Collection
     * @example
     * // Get one Collection
     * const collection = await prisma.collection.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CollectionFindUniqueArgs>(args: SelectSubset<T, CollectionFindUniqueArgs<ExtArgs>>): Prisma__CollectionClient<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Collection that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CollectionFindUniqueOrThrowArgs} args - Arguments to find a Collection
     * @example
     * // Get one Collection
     * const collection = await prisma.collection.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CollectionFindUniqueOrThrowArgs>(args: SelectSubset<T, CollectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CollectionClient<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Collection that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionFindFirstArgs} args - Arguments to find a Collection
     * @example
     * // Get one Collection
     * const collection = await prisma.collection.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CollectionFindFirstArgs>(args?: SelectSubset<T, CollectionFindFirstArgs<ExtArgs>>): Prisma__CollectionClient<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Collection that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionFindFirstOrThrowArgs} args - Arguments to find a Collection
     * @example
     * // Get one Collection
     * const collection = await prisma.collection.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CollectionFindFirstOrThrowArgs>(args?: SelectSubset<T, CollectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__CollectionClient<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Collections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Collections
     * const collections = await prisma.collection.findMany()
     * 
     * // Get first 10 Collections
     * const collections = await prisma.collection.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const collectionWithIdOnly = await prisma.collection.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CollectionFindManyArgs>(args?: SelectSubset<T, CollectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Collection.
     * @param {CollectionCreateArgs} args - Arguments to create a Collection.
     * @example
     * // Create one Collection
     * const Collection = await prisma.collection.create({
     *   data: {
     *     // ... data to create a Collection
     *   }
     * })
     * 
     */
    create<T extends CollectionCreateArgs>(args: SelectSubset<T, CollectionCreateArgs<ExtArgs>>): Prisma__CollectionClient<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Collections.
     * @param {CollectionCreateManyArgs} args - Arguments to create many Collections.
     * @example
     * // Create many Collections
     * const collection = await prisma.collection.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CollectionCreateManyArgs>(args?: SelectSubset<T, CollectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Collections and returns the data saved in the database.
     * @param {CollectionCreateManyAndReturnArgs} args - Arguments to create many Collections.
     * @example
     * // Create many Collections
     * const collection = await prisma.collection.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Collections and only return the `id`
     * const collectionWithIdOnly = await prisma.collection.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CollectionCreateManyAndReturnArgs>(args?: SelectSubset<T, CollectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Collection.
     * @param {CollectionDeleteArgs} args - Arguments to delete one Collection.
     * @example
     * // Delete one Collection
     * const Collection = await prisma.collection.delete({
     *   where: {
     *     // ... filter to delete one Collection
     *   }
     * })
     * 
     */
    delete<T extends CollectionDeleteArgs>(args: SelectSubset<T, CollectionDeleteArgs<ExtArgs>>): Prisma__CollectionClient<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Collection.
     * @param {CollectionUpdateArgs} args - Arguments to update one Collection.
     * @example
     * // Update one Collection
     * const collection = await prisma.collection.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CollectionUpdateArgs>(args: SelectSubset<T, CollectionUpdateArgs<ExtArgs>>): Prisma__CollectionClient<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Collections.
     * @param {CollectionDeleteManyArgs} args - Arguments to filter Collections to delete.
     * @example
     * // Delete a few Collections
     * const { count } = await prisma.collection.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CollectionDeleteManyArgs>(args?: SelectSubset<T, CollectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Collections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Collections
     * const collection = await prisma.collection.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CollectionUpdateManyArgs>(args: SelectSubset<T, CollectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Collection.
     * @param {CollectionUpsertArgs} args - Arguments to update or create a Collection.
     * @example
     * // Update or create a Collection
     * const collection = await prisma.collection.upsert({
     *   create: {
     *     // ... data to create a Collection
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Collection we want to update
     *   }
     * })
     */
    upsert<T extends CollectionUpsertArgs>(args: SelectSubset<T, CollectionUpsertArgs<ExtArgs>>): Prisma__CollectionClient<$Result.GetResult<Prisma.$CollectionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Collections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionCountArgs} args - Arguments to filter Collections to count.
     * @example
     * // Count the number of Collections
     * const count = await prisma.collection.count({
     *   where: {
     *     // ... the filter for the Collections we want to count
     *   }
     * })
    **/
    count<T extends CollectionCountArgs>(
      args?: Subset<T, CollectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CollectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Collection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CollectionAggregateArgs>(args: Subset<T, CollectionAggregateArgs>): Prisma.PrismaPromise<GetCollectionAggregateType<T>>

    /**
     * Group by Collection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CollectionGroupByArgs} args - Group by arguments.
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
      T extends CollectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CollectionGroupByArgs['orderBy'] }
        : { orderBy?: CollectionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CollectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCollectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Collection model
   */
  readonly fields: CollectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Collection.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CollectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    schedule<T extends Collection$scheduleArgs<ExtArgs> = {}>(args?: Subset<T, Collection$scheduleArgs<ExtArgs>>): Prisma__WasteScheduleClient<$Result.GetResult<Prisma.$WasteSchedulePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    collectionPoint<T extends CollectionPointDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CollectionPointDefaultArgs<ExtArgs>>): Prisma__CollectionPointClient<$Result.GetResult<Prisma.$CollectionPointPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    collector<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the Collection model
   */ 
  interface CollectionFieldRefs {
    readonly id: FieldRef<"Collection", 'String'>
    readonly scheduleId: FieldRef<"Collection", 'String'>
    readonly collectionPointId: FieldRef<"Collection", 'String'>
    readonly collectorId: FieldRef<"Collection", 'String'>
    readonly status: FieldRef<"Collection", 'String'>
    readonly wasteType: FieldRef<"Collection", 'String'>
    readonly quantity: FieldRef<"Collection", 'Float'>
    readonly unit: FieldRef<"Collection", 'String'>
    readonly remarks: FieldRef<"Collection", 'String'>
    readonly collectedAt: FieldRef<"Collection", 'DateTime'>
    readonly createdAt: FieldRef<"Collection", 'DateTime'>
    readonly updatedAt: FieldRef<"Collection", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Collection findUnique
   */
  export type CollectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    /**
     * Filter, which Collection to fetch.
     */
    where: CollectionWhereUniqueInput
  }

  /**
   * Collection findUniqueOrThrow
   */
  export type CollectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    /**
     * Filter, which Collection to fetch.
     */
    where: CollectionWhereUniqueInput
  }

  /**
   * Collection findFirst
   */
  export type CollectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    /**
     * Filter, which Collection to fetch.
     */
    where?: CollectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Collections to fetch.
     */
    orderBy?: CollectionOrderByWithRelationInput | CollectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Collections.
     */
    cursor?: CollectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Collections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Collections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Collections.
     */
    distinct?: CollectionScalarFieldEnum | CollectionScalarFieldEnum[]
  }

  /**
   * Collection findFirstOrThrow
   */
  export type CollectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    /**
     * Filter, which Collection to fetch.
     */
    where?: CollectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Collections to fetch.
     */
    orderBy?: CollectionOrderByWithRelationInput | CollectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Collections.
     */
    cursor?: CollectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Collections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Collections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Collections.
     */
    distinct?: CollectionScalarFieldEnum | CollectionScalarFieldEnum[]
  }

  /**
   * Collection findMany
   */
  export type CollectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    /**
     * Filter, which Collections to fetch.
     */
    where?: CollectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Collections to fetch.
     */
    orderBy?: CollectionOrderByWithRelationInput | CollectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Collections.
     */
    cursor?: CollectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Collections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Collections.
     */
    skip?: number
    distinct?: CollectionScalarFieldEnum | CollectionScalarFieldEnum[]
  }

  /**
   * Collection create
   */
  export type CollectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    /**
     * The data needed to create a Collection.
     */
    data: XOR<CollectionCreateInput, CollectionUncheckedCreateInput>
  }

  /**
   * Collection createMany
   */
  export type CollectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Collections.
     */
    data: CollectionCreateManyInput | CollectionCreateManyInput[]
  }

  /**
   * Collection createManyAndReturn
   */
  export type CollectionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Collections.
     */
    data: CollectionCreateManyInput | CollectionCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Collection update
   */
  export type CollectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    /**
     * The data needed to update a Collection.
     */
    data: XOR<CollectionUpdateInput, CollectionUncheckedUpdateInput>
    /**
     * Choose, which Collection to update.
     */
    where: CollectionWhereUniqueInput
  }

  /**
   * Collection updateMany
   */
  export type CollectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Collections.
     */
    data: XOR<CollectionUpdateManyMutationInput, CollectionUncheckedUpdateManyInput>
    /**
     * Filter which Collections to update
     */
    where?: CollectionWhereInput
  }

  /**
   * Collection upsert
   */
  export type CollectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    /**
     * The filter to search for the Collection to update in case it exists.
     */
    where: CollectionWhereUniqueInput
    /**
     * In case the Collection found by the `where` argument doesn't exist, create a new Collection with this data.
     */
    create: XOR<CollectionCreateInput, CollectionUncheckedCreateInput>
    /**
     * In case the Collection was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CollectionUpdateInput, CollectionUncheckedUpdateInput>
  }

  /**
   * Collection delete
   */
  export type CollectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
    /**
     * Filter which Collection to delete.
     */
    where: CollectionWhereUniqueInput
  }

  /**
   * Collection deleteMany
   */
  export type CollectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Collections to delete
     */
    where?: CollectionWhereInput
  }

  /**
   * Collection.schedule
   */
  export type Collection$scheduleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WasteSchedule
     */
    select?: WasteScheduleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WasteScheduleInclude<ExtArgs> | null
    where?: WasteScheduleWhereInput
  }

  /**
   * Collection without action
   */
  export type CollectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Collection
     */
    select?: CollectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CollectionInclude<ExtArgs> | null
  }


  /**
   * Model RecyclingCenter
   */

  export type AggregateRecyclingCenter = {
    _count: RecyclingCenterCountAggregateOutputType | null
    _min: RecyclingCenterMinAggregateOutputType | null
    _max: RecyclingCenterMaxAggregateOutputType | null
  }

  export type RecyclingCenterMinAggregateOutputType = {
    id: string | null
    name: string | null
    address: string | null
    phone: string | null
    email: string | null
    wasteTypes: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RecyclingCenterMaxAggregateOutputType = {
    id: string | null
    name: string | null
    address: string | null
    phone: string | null
    email: string | null
    wasteTypes: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RecyclingCenterCountAggregateOutputType = {
    id: number
    name: number
    address: number
    phone: number
    email: number
    wasteTypes: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RecyclingCenterMinAggregateInputType = {
    id?: true
    name?: true
    address?: true
    phone?: true
    email?: true
    wasteTypes?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RecyclingCenterMaxAggregateInputType = {
    id?: true
    name?: true
    address?: true
    phone?: true
    email?: true
    wasteTypes?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RecyclingCenterCountAggregateInputType = {
    id?: true
    name?: true
    address?: true
    phone?: true
    email?: true
    wasteTypes?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RecyclingCenterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RecyclingCenter to aggregate.
     */
    where?: RecyclingCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecyclingCenters to fetch.
     */
    orderBy?: RecyclingCenterOrderByWithRelationInput | RecyclingCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RecyclingCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecyclingCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecyclingCenters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RecyclingCenters
    **/
    _count?: true | RecyclingCenterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RecyclingCenterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RecyclingCenterMaxAggregateInputType
  }

  export type GetRecyclingCenterAggregateType<T extends RecyclingCenterAggregateArgs> = {
        [P in keyof T & keyof AggregateRecyclingCenter]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRecyclingCenter[P]>
      : GetScalarType<T[P], AggregateRecyclingCenter[P]>
  }




  export type RecyclingCenterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RecyclingCenterWhereInput
    orderBy?: RecyclingCenterOrderByWithAggregationInput | RecyclingCenterOrderByWithAggregationInput[]
    by: RecyclingCenterScalarFieldEnum[] | RecyclingCenterScalarFieldEnum
    having?: RecyclingCenterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RecyclingCenterCountAggregateInputType | true
    _min?: RecyclingCenterMinAggregateInputType
    _max?: RecyclingCenterMaxAggregateInputType
  }

  export type RecyclingCenterGroupByOutputType = {
    id: string
    name: string
    address: string | null
    phone: string | null
    email: string | null
    wasteTypes: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: RecyclingCenterCountAggregateOutputType | null
    _min: RecyclingCenterMinAggregateOutputType | null
    _max: RecyclingCenterMaxAggregateOutputType | null
  }

  type GetRecyclingCenterGroupByPayload<T extends RecyclingCenterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RecyclingCenterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RecyclingCenterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RecyclingCenterGroupByOutputType[P]>
            : GetScalarType<T[P], RecyclingCenterGroupByOutputType[P]>
        }
      >
    >


  export type RecyclingCenterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    address?: boolean
    phone?: boolean
    email?: boolean
    wasteTypes?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    recyclingRecords?: boolean | RecyclingCenter$recyclingRecordsArgs<ExtArgs>
    _count?: boolean | RecyclingCenterCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["recyclingCenter"]>

  export type RecyclingCenterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    address?: boolean
    phone?: boolean
    email?: boolean
    wasteTypes?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["recyclingCenter"]>

  export type RecyclingCenterSelectScalar = {
    id?: boolean
    name?: boolean
    address?: boolean
    phone?: boolean
    email?: boolean
    wasteTypes?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RecyclingCenterInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    recyclingRecords?: boolean | RecyclingCenter$recyclingRecordsArgs<ExtArgs>
    _count?: boolean | RecyclingCenterCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RecyclingCenterIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RecyclingCenterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RecyclingCenter"
    objects: {
      recyclingRecords: Prisma.$RecyclingRecordPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      address: string | null
      phone: string | null
      email: string | null
      wasteTypes: string
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["recyclingCenter"]>
    composites: {}
  }

  type RecyclingCenterGetPayload<S extends boolean | null | undefined | RecyclingCenterDefaultArgs> = $Result.GetResult<Prisma.$RecyclingCenterPayload, S>

  type RecyclingCenterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RecyclingCenterFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RecyclingCenterCountAggregateInputType | true
    }

  export interface RecyclingCenterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RecyclingCenter'], meta: { name: 'RecyclingCenter' } }
    /**
     * Find zero or one RecyclingCenter that matches the filter.
     * @param {RecyclingCenterFindUniqueArgs} args - Arguments to find a RecyclingCenter
     * @example
     * // Get one RecyclingCenter
     * const recyclingCenter = await prisma.recyclingCenter.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RecyclingCenterFindUniqueArgs>(args: SelectSubset<T, RecyclingCenterFindUniqueArgs<ExtArgs>>): Prisma__RecyclingCenterClient<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RecyclingCenter that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RecyclingCenterFindUniqueOrThrowArgs} args - Arguments to find a RecyclingCenter
     * @example
     * // Get one RecyclingCenter
     * const recyclingCenter = await prisma.recyclingCenter.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RecyclingCenterFindUniqueOrThrowArgs>(args: SelectSubset<T, RecyclingCenterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RecyclingCenterClient<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RecyclingCenter that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingCenterFindFirstArgs} args - Arguments to find a RecyclingCenter
     * @example
     * // Get one RecyclingCenter
     * const recyclingCenter = await prisma.recyclingCenter.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RecyclingCenterFindFirstArgs>(args?: SelectSubset<T, RecyclingCenterFindFirstArgs<ExtArgs>>): Prisma__RecyclingCenterClient<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RecyclingCenter that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingCenterFindFirstOrThrowArgs} args - Arguments to find a RecyclingCenter
     * @example
     * // Get one RecyclingCenter
     * const recyclingCenter = await prisma.recyclingCenter.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RecyclingCenterFindFirstOrThrowArgs>(args?: SelectSubset<T, RecyclingCenterFindFirstOrThrowArgs<ExtArgs>>): Prisma__RecyclingCenterClient<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RecyclingCenters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingCenterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RecyclingCenters
     * const recyclingCenters = await prisma.recyclingCenter.findMany()
     * 
     * // Get first 10 RecyclingCenters
     * const recyclingCenters = await prisma.recyclingCenter.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const recyclingCenterWithIdOnly = await prisma.recyclingCenter.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RecyclingCenterFindManyArgs>(args?: SelectSubset<T, RecyclingCenterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RecyclingCenter.
     * @param {RecyclingCenterCreateArgs} args - Arguments to create a RecyclingCenter.
     * @example
     * // Create one RecyclingCenter
     * const RecyclingCenter = await prisma.recyclingCenter.create({
     *   data: {
     *     // ... data to create a RecyclingCenter
     *   }
     * })
     * 
     */
    create<T extends RecyclingCenterCreateArgs>(args: SelectSubset<T, RecyclingCenterCreateArgs<ExtArgs>>): Prisma__RecyclingCenterClient<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RecyclingCenters.
     * @param {RecyclingCenterCreateManyArgs} args - Arguments to create many RecyclingCenters.
     * @example
     * // Create many RecyclingCenters
     * const recyclingCenter = await prisma.recyclingCenter.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RecyclingCenterCreateManyArgs>(args?: SelectSubset<T, RecyclingCenterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RecyclingCenters and returns the data saved in the database.
     * @param {RecyclingCenterCreateManyAndReturnArgs} args - Arguments to create many RecyclingCenters.
     * @example
     * // Create many RecyclingCenters
     * const recyclingCenter = await prisma.recyclingCenter.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RecyclingCenters and only return the `id`
     * const recyclingCenterWithIdOnly = await prisma.recyclingCenter.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RecyclingCenterCreateManyAndReturnArgs>(args?: SelectSubset<T, RecyclingCenterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RecyclingCenter.
     * @param {RecyclingCenterDeleteArgs} args - Arguments to delete one RecyclingCenter.
     * @example
     * // Delete one RecyclingCenter
     * const RecyclingCenter = await prisma.recyclingCenter.delete({
     *   where: {
     *     // ... filter to delete one RecyclingCenter
     *   }
     * })
     * 
     */
    delete<T extends RecyclingCenterDeleteArgs>(args: SelectSubset<T, RecyclingCenterDeleteArgs<ExtArgs>>): Prisma__RecyclingCenterClient<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RecyclingCenter.
     * @param {RecyclingCenterUpdateArgs} args - Arguments to update one RecyclingCenter.
     * @example
     * // Update one RecyclingCenter
     * const recyclingCenter = await prisma.recyclingCenter.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RecyclingCenterUpdateArgs>(args: SelectSubset<T, RecyclingCenterUpdateArgs<ExtArgs>>): Prisma__RecyclingCenterClient<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RecyclingCenters.
     * @param {RecyclingCenterDeleteManyArgs} args - Arguments to filter RecyclingCenters to delete.
     * @example
     * // Delete a few RecyclingCenters
     * const { count } = await prisma.recyclingCenter.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RecyclingCenterDeleteManyArgs>(args?: SelectSubset<T, RecyclingCenterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RecyclingCenters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingCenterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RecyclingCenters
     * const recyclingCenter = await prisma.recyclingCenter.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RecyclingCenterUpdateManyArgs>(args: SelectSubset<T, RecyclingCenterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RecyclingCenter.
     * @param {RecyclingCenterUpsertArgs} args - Arguments to update or create a RecyclingCenter.
     * @example
     * // Update or create a RecyclingCenter
     * const recyclingCenter = await prisma.recyclingCenter.upsert({
     *   create: {
     *     // ... data to create a RecyclingCenter
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RecyclingCenter we want to update
     *   }
     * })
     */
    upsert<T extends RecyclingCenterUpsertArgs>(args: SelectSubset<T, RecyclingCenterUpsertArgs<ExtArgs>>): Prisma__RecyclingCenterClient<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RecyclingCenters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingCenterCountArgs} args - Arguments to filter RecyclingCenters to count.
     * @example
     * // Count the number of RecyclingCenters
     * const count = await prisma.recyclingCenter.count({
     *   where: {
     *     // ... the filter for the RecyclingCenters we want to count
     *   }
     * })
    **/
    count<T extends RecyclingCenterCountArgs>(
      args?: Subset<T, RecyclingCenterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RecyclingCenterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RecyclingCenter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingCenterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RecyclingCenterAggregateArgs>(args: Subset<T, RecyclingCenterAggregateArgs>): Prisma.PrismaPromise<GetRecyclingCenterAggregateType<T>>

    /**
     * Group by RecyclingCenter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingCenterGroupByArgs} args - Group by arguments.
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
      T extends RecyclingCenterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RecyclingCenterGroupByArgs['orderBy'] }
        : { orderBy?: RecyclingCenterGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RecyclingCenterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRecyclingCenterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RecyclingCenter model
   */
  readonly fields: RecyclingCenterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RecyclingCenter.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RecyclingCenterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    recyclingRecords<T extends RecyclingCenter$recyclingRecordsArgs<ExtArgs> = {}>(args?: Subset<T, RecyclingCenter$recyclingRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the RecyclingCenter model
   */ 
  interface RecyclingCenterFieldRefs {
    readonly id: FieldRef<"RecyclingCenter", 'String'>
    readonly name: FieldRef<"RecyclingCenter", 'String'>
    readonly address: FieldRef<"RecyclingCenter", 'String'>
    readonly phone: FieldRef<"RecyclingCenter", 'String'>
    readonly email: FieldRef<"RecyclingCenter", 'String'>
    readonly wasteTypes: FieldRef<"RecyclingCenter", 'String'>
    readonly isActive: FieldRef<"RecyclingCenter", 'Boolean'>
    readonly createdAt: FieldRef<"RecyclingCenter", 'DateTime'>
    readonly updatedAt: FieldRef<"RecyclingCenter", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RecyclingCenter findUnique
   */
  export type RecyclingCenterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingCenterInclude<ExtArgs> | null
    /**
     * Filter, which RecyclingCenter to fetch.
     */
    where: RecyclingCenterWhereUniqueInput
  }

  /**
   * RecyclingCenter findUniqueOrThrow
   */
  export type RecyclingCenterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingCenterInclude<ExtArgs> | null
    /**
     * Filter, which RecyclingCenter to fetch.
     */
    where: RecyclingCenterWhereUniqueInput
  }

  /**
   * RecyclingCenter findFirst
   */
  export type RecyclingCenterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingCenterInclude<ExtArgs> | null
    /**
     * Filter, which RecyclingCenter to fetch.
     */
    where?: RecyclingCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecyclingCenters to fetch.
     */
    orderBy?: RecyclingCenterOrderByWithRelationInput | RecyclingCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RecyclingCenters.
     */
    cursor?: RecyclingCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecyclingCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecyclingCenters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RecyclingCenters.
     */
    distinct?: RecyclingCenterScalarFieldEnum | RecyclingCenterScalarFieldEnum[]
  }

  /**
   * RecyclingCenter findFirstOrThrow
   */
  export type RecyclingCenterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingCenterInclude<ExtArgs> | null
    /**
     * Filter, which RecyclingCenter to fetch.
     */
    where?: RecyclingCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecyclingCenters to fetch.
     */
    orderBy?: RecyclingCenterOrderByWithRelationInput | RecyclingCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RecyclingCenters.
     */
    cursor?: RecyclingCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecyclingCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecyclingCenters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RecyclingCenters.
     */
    distinct?: RecyclingCenterScalarFieldEnum | RecyclingCenterScalarFieldEnum[]
  }

  /**
   * RecyclingCenter findMany
   */
  export type RecyclingCenterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingCenterInclude<ExtArgs> | null
    /**
     * Filter, which RecyclingCenters to fetch.
     */
    where?: RecyclingCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecyclingCenters to fetch.
     */
    orderBy?: RecyclingCenterOrderByWithRelationInput | RecyclingCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RecyclingCenters.
     */
    cursor?: RecyclingCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecyclingCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecyclingCenters.
     */
    skip?: number
    distinct?: RecyclingCenterScalarFieldEnum | RecyclingCenterScalarFieldEnum[]
  }

  /**
   * RecyclingCenter create
   */
  export type RecyclingCenterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingCenterInclude<ExtArgs> | null
    /**
     * The data needed to create a RecyclingCenter.
     */
    data: XOR<RecyclingCenterCreateInput, RecyclingCenterUncheckedCreateInput>
  }

  /**
   * RecyclingCenter createMany
   */
  export type RecyclingCenterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RecyclingCenters.
     */
    data: RecyclingCenterCreateManyInput | RecyclingCenterCreateManyInput[]
  }

  /**
   * RecyclingCenter createManyAndReturn
   */
  export type RecyclingCenterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RecyclingCenters.
     */
    data: RecyclingCenterCreateManyInput | RecyclingCenterCreateManyInput[]
  }

  /**
   * RecyclingCenter update
   */
  export type RecyclingCenterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingCenterInclude<ExtArgs> | null
    /**
     * The data needed to update a RecyclingCenter.
     */
    data: XOR<RecyclingCenterUpdateInput, RecyclingCenterUncheckedUpdateInput>
    /**
     * Choose, which RecyclingCenter to update.
     */
    where: RecyclingCenterWhereUniqueInput
  }

  /**
   * RecyclingCenter updateMany
   */
  export type RecyclingCenterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RecyclingCenters.
     */
    data: XOR<RecyclingCenterUpdateManyMutationInput, RecyclingCenterUncheckedUpdateManyInput>
    /**
     * Filter which RecyclingCenters to update
     */
    where?: RecyclingCenterWhereInput
  }

  /**
   * RecyclingCenter upsert
   */
  export type RecyclingCenterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingCenterInclude<ExtArgs> | null
    /**
     * The filter to search for the RecyclingCenter to update in case it exists.
     */
    where: RecyclingCenterWhereUniqueInput
    /**
     * In case the RecyclingCenter found by the `where` argument doesn't exist, create a new RecyclingCenter with this data.
     */
    create: XOR<RecyclingCenterCreateInput, RecyclingCenterUncheckedCreateInput>
    /**
     * In case the RecyclingCenter was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RecyclingCenterUpdateInput, RecyclingCenterUncheckedUpdateInput>
  }

  /**
   * RecyclingCenter delete
   */
  export type RecyclingCenterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingCenterInclude<ExtArgs> | null
    /**
     * Filter which RecyclingCenter to delete.
     */
    where: RecyclingCenterWhereUniqueInput
  }

  /**
   * RecyclingCenter deleteMany
   */
  export type RecyclingCenterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RecyclingCenters to delete
     */
    where?: RecyclingCenterWhereInput
  }

  /**
   * RecyclingCenter.recyclingRecords
   */
  export type RecyclingCenter$recyclingRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    where?: RecyclingRecordWhereInput
    orderBy?: RecyclingRecordOrderByWithRelationInput | RecyclingRecordOrderByWithRelationInput[]
    cursor?: RecyclingRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RecyclingRecordScalarFieldEnum | RecyclingRecordScalarFieldEnum[]
  }

  /**
   * RecyclingCenter without action
   */
  export type RecyclingCenterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingCenter
     */
    select?: RecyclingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingCenterInclude<ExtArgs> | null
  }


  /**
   * Model RecyclingRecord
   */

  export type AggregateRecyclingRecord = {
    _count: RecyclingRecordCountAggregateOutputType | null
    _avg: RecyclingRecordAvgAggregateOutputType | null
    _sum: RecyclingRecordSumAggregateOutputType | null
    _min: RecyclingRecordMinAggregateOutputType | null
    _max: RecyclingRecordMaxAggregateOutputType | null
  }

  export type RecyclingRecordAvgAggregateOutputType = {
    quantity: number | null
  }

  export type RecyclingRecordSumAggregateOutputType = {
    quantity: number | null
  }

  export type RecyclingRecordMinAggregateOutputType = {
    id: string | null
    wasteType: string | null
    quantity: number | null
    unit: string | null
    recyclingCenterId: string | null
    collectorId: string | null
    notes: string | null
    deliveredAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RecyclingRecordMaxAggregateOutputType = {
    id: string | null
    wasteType: string | null
    quantity: number | null
    unit: string | null
    recyclingCenterId: string | null
    collectorId: string | null
    notes: string | null
    deliveredAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RecyclingRecordCountAggregateOutputType = {
    id: number
    wasteType: number
    quantity: number
    unit: number
    recyclingCenterId: number
    collectorId: number
    notes: number
    deliveredAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RecyclingRecordAvgAggregateInputType = {
    quantity?: true
  }

  export type RecyclingRecordSumAggregateInputType = {
    quantity?: true
  }

  export type RecyclingRecordMinAggregateInputType = {
    id?: true
    wasteType?: true
    quantity?: true
    unit?: true
    recyclingCenterId?: true
    collectorId?: true
    notes?: true
    deliveredAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RecyclingRecordMaxAggregateInputType = {
    id?: true
    wasteType?: true
    quantity?: true
    unit?: true
    recyclingCenterId?: true
    collectorId?: true
    notes?: true
    deliveredAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RecyclingRecordCountAggregateInputType = {
    id?: true
    wasteType?: true
    quantity?: true
    unit?: true
    recyclingCenterId?: true
    collectorId?: true
    notes?: true
    deliveredAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RecyclingRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RecyclingRecord to aggregate.
     */
    where?: RecyclingRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecyclingRecords to fetch.
     */
    orderBy?: RecyclingRecordOrderByWithRelationInput | RecyclingRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RecyclingRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecyclingRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecyclingRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RecyclingRecords
    **/
    _count?: true | RecyclingRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RecyclingRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RecyclingRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RecyclingRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RecyclingRecordMaxAggregateInputType
  }

  export type GetRecyclingRecordAggregateType<T extends RecyclingRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateRecyclingRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRecyclingRecord[P]>
      : GetScalarType<T[P], AggregateRecyclingRecord[P]>
  }




  export type RecyclingRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RecyclingRecordWhereInput
    orderBy?: RecyclingRecordOrderByWithAggregationInput | RecyclingRecordOrderByWithAggregationInput[]
    by: RecyclingRecordScalarFieldEnum[] | RecyclingRecordScalarFieldEnum
    having?: RecyclingRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RecyclingRecordCountAggregateInputType | true
    _avg?: RecyclingRecordAvgAggregateInputType
    _sum?: RecyclingRecordSumAggregateInputType
    _min?: RecyclingRecordMinAggregateInputType
    _max?: RecyclingRecordMaxAggregateInputType
  }

  export type RecyclingRecordGroupByOutputType = {
    id: string
    wasteType: string
    quantity: number
    unit: string
    recyclingCenterId: string
    collectorId: string
    notes: string | null
    deliveredAt: Date
    createdAt: Date
    updatedAt: Date
    _count: RecyclingRecordCountAggregateOutputType | null
    _avg: RecyclingRecordAvgAggregateOutputType | null
    _sum: RecyclingRecordSumAggregateOutputType | null
    _min: RecyclingRecordMinAggregateOutputType | null
    _max: RecyclingRecordMaxAggregateOutputType | null
  }

  type GetRecyclingRecordGroupByPayload<T extends RecyclingRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RecyclingRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RecyclingRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RecyclingRecordGroupByOutputType[P]>
            : GetScalarType<T[P], RecyclingRecordGroupByOutputType[P]>
        }
      >
    >


  export type RecyclingRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wasteType?: boolean
    quantity?: boolean
    unit?: boolean
    recyclingCenterId?: boolean
    collectorId?: boolean
    notes?: boolean
    deliveredAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    recyclingCenter?: boolean | RecyclingCenterDefaultArgs<ExtArgs>
    collector?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["recyclingRecord"]>

  export type RecyclingRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    wasteType?: boolean
    quantity?: boolean
    unit?: boolean
    recyclingCenterId?: boolean
    collectorId?: boolean
    notes?: boolean
    deliveredAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    recyclingCenter?: boolean | RecyclingCenterDefaultArgs<ExtArgs>
    collector?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["recyclingRecord"]>

  export type RecyclingRecordSelectScalar = {
    id?: boolean
    wasteType?: boolean
    quantity?: boolean
    unit?: boolean
    recyclingCenterId?: boolean
    collectorId?: boolean
    notes?: boolean
    deliveredAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RecyclingRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    recyclingCenter?: boolean | RecyclingCenterDefaultArgs<ExtArgs>
    collector?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type RecyclingRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    recyclingCenter?: boolean | RecyclingCenterDefaultArgs<ExtArgs>
    collector?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $RecyclingRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RecyclingRecord"
    objects: {
      recyclingCenter: Prisma.$RecyclingCenterPayload<ExtArgs>
      collector: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      wasteType: string
      quantity: number
      unit: string
      recyclingCenterId: string
      collectorId: string
      notes: string | null
      deliveredAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["recyclingRecord"]>
    composites: {}
  }

  type RecyclingRecordGetPayload<S extends boolean | null | undefined | RecyclingRecordDefaultArgs> = $Result.GetResult<Prisma.$RecyclingRecordPayload, S>

  type RecyclingRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RecyclingRecordFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RecyclingRecordCountAggregateInputType | true
    }

  export interface RecyclingRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RecyclingRecord'], meta: { name: 'RecyclingRecord' } }
    /**
     * Find zero or one RecyclingRecord that matches the filter.
     * @param {RecyclingRecordFindUniqueArgs} args - Arguments to find a RecyclingRecord
     * @example
     * // Get one RecyclingRecord
     * const recyclingRecord = await prisma.recyclingRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RecyclingRecordFindUniqueArgs>(args: SelectSubset<T, RecyclingRecordFindUniqueArgs<ExtArgs>>): Prisma__RecyclingRecordClient<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RecyclingRecord that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RecyclingRecordFindUniqueOrThrowArgs} args - Arguments to find a RecyclingRecord
     * @example
     * // Get one RecyclingRecord
     * const recyclingRecord = await prisma.recyclingRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RecyclingRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, RecyclingRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RecyclingRecordClient<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RecyclingRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingRecordFindFirstArgs} args - Arguments to find a RecyclingRecord
     * @example
     * // Get one RecyclingRecord
     * const recyclingRecord = await prisma.recyclingRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RecyclingRecordFindFirstArgs>(args?: SelectSubset<T, RecyclingRecordFindFirstArgs<ExtArgs>>): Prisma__RecyclingRecordClient<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RecyclingRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingRecordFindFirstOrThrowArgs} args - Arguments to find a RecyclingRecord
     * @example
     * // Get one RecyclingRecord
     * const recyclingRecord = await prisma.recyclingRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RecyclingRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, RecyclingRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__RecyclingRecordClient<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RecyclingRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RecyclingRecords
     * const recyclingRecords = await prisma.recyclingRecord.findMany()
     * 
     * // Get first 10 RecyclingRecords
     * const recyclingRecords = await prisma.recyclingRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const recyclingRecordWithIdOnly = await prisma.recyclingRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RecyclingRecordFindManyArgs>(args?: SelectSubset<T, RecyclingRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RecyclingRecord.
     * @param {RecyclingRecordCreateArgs} args - Arguments to create a RecyclingRecord.
     * @example
     * // Create one RecyclingRecord
     * const RecyclingRecord = await prisma.recyclingRecord.create({
     *   data: {
     *     // ... data to create a RecyclingRecord
     *   }
     * })
     * 
     */
    create<T extends RecyclingRecordCreateArgs>(args: SelectSubset<T, RecyclingRecordCreateArgs<ExtArgs>>): Prisma__RecyclingRecordClient<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RecyclingRecords.
     * @param {RecyclingRecordCreateManyArgs} args - Arguments to create many RecyclingRecords.
     * @example
     * // Create many RecyclingRecords
     * const recyclingRecord = await prisma.recyclingRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RecyclingRecordCreateManyArgs>(args?: SelectSubset<T, RecyclingRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RecyclingRecords and returns the data saved in the database.
     * @param {RecyclingRecordCreateManyAndReturnArgs} args - Arguments to create many RecyclingRecords.
     * @example
     * // Create many RecyclingRecords
     * const recyclingRecord = await prisma.recyclingRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RecyclingRecords and only return the `id`
     * const recyclingRecordWithIdOnly = await prisma.recyclingRecord.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RecyclingRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, RecyclingRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RecyclingRecord.
     * @param {RecyclingRecordDeleteArgs} args - Arguments to delete one RecyclingRecord.
     * @example
     * // Delete one RecyclingRecord
     * const RecyclingRecord = await prisma.recyclingRecord.delete({
     *   where: {
     *     // ... filter to delete one RecyclingRecord
     *   }
     * })
     * 
     */
    delete<T extends RecyclingRecordDeleteArgs>(args: SelectSubset<T, RecyclingRecordDeleteArgs<ExtArgs>>): Prisma__RecyclingRecordClient<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RecyclingRecord.
     * @param {RecyclingRecordUpdateArgs} args - Arguments to update one RecyclingRecord.
     * @example
     * // Update one RecyclingRecord
     * const recyclingRecord = await prisma.recyclingRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RecyclingRecordUpdateArgs>(args: SelectSubset<T, RecyclingRecordUpdateArgs<ExtArgs>>): Prisma__RecyclingRecordClient<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RecyclingRecords.
     * @param {RecyclingRecordDeleteManyArgs} args - Arguments to filter RecyclingRecords to delete.
     * @example
     * // Delete a few RecyclingRecords
     * const { count } = await prisma.recyclingRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RecyclingRecordDeleteManyArgs>(args?: SelectSubset<T, RecyclingRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RecyclingRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RecyclingRecords
     * const recyclingRecord = await prisma.recyclingRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RecyclingRecordUpdateManyArgs>(args: SelectSubset<T, RecyclingRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RecyclingRecord.
     * @param {RecyclingRecordUpsertArgs} args - Arguments to update or create a RecyclingRecord.
     * @example
     * // Update or create a RecyclingRecord
     * const recyclingRecord = await prisma.recyclingRecord.upsert({
     *   create: {
     *     // ... data to create a RecyclingRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RecyclingRecord we want to update
     *   }
     * })
     */
    upsert<T extends RecyclingRecordUpsertArgs>(args: SelectSubset<T, RecyclingRecordUpsertArgs<ExtArgs>>): Prisma__RecyclingRecordClient<$Result.GetResult<Prisma.$RecyclingRecordPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RecyclingRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingRecordCountArgs} args - Arguments to filter RecyclingRecords to count.
     * @example
     * // Count the number of RecyclingRecords
     * const count = await prisma.recyclingRecord.count({
     *   where: {
     *     // ... the filter for the RecyclingRecords we want to count
     *   }
     * })
    **/
    count<T extends RecyclingRecordCountArgs>(
      args?: Subset<T, RecyclingRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RecyclingRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RecyclingRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RecyclingRecordAggregateArgs>(args: Subset<T, RecyclingRecordAggregateArgs>): Prisma.PrismaPromise<GetRecyclingRecordAggregateType<T>>

    /**
     * Group by RecyclingRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecyclingRecordGroupByArgs} args - Group by arguments.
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
      T extends RecyclingRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RecyclingRecordGroupByArgs['orderBy'] }
        : { orderBy?: RecyclingRecordGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RecyclingRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRecyclingRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RecyclingRecord model
   */
  readonly fields: RecyclingRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RecyclingRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RecyclingRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    recyclingCenter<T extends RecyclingCenterDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RecyclingCenterDefaultArgs<ExtArgs>>): Prisma__RecyclingCenterClient<$Result.GetResult<Prisma.$RecyclingCenterPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    collector<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the RecyclingRecord model
   */ 
  interface RecyclingRecordFieldRefs {
    readonly id: FieldRef<"RecyclingRecord", 'String'>
    readonly wasteType: FieldRef<"RecyclingRecord", 'String'>
    readonly quantity: FieldRef<"RecyclingRecord", 'Float'>
    readonly unit: FieldRef<"RecyclingRecord", 'String'>
    readonly recyclingCenterId: FieldRef<"RecyclingRecord", 'String'>
    readonly collectorId: FieldRef<"RecyclingRecord", 'String'>
    readonly notes: FieldRef<"RecyclingRecord", 'String'>
    readonly deliveredAt: FieldRef<"RecyclingRecord", 'DateTime'>
    readonly createdAt: FieldRef<"RecyclingRecord", 'DateTime'>
    readonly updatedAt: FieldRef<"RecyclingRecord", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RecyclingRecord findUnique
   */
  export type RecyclingRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    /**
     * Filter, which RecyclingRecord to fetch.
     */
    where: RecyclingRecordWhereUniqueInput
  }

  /**
   * RecyclingRecord findUniqueOrThrow
   */
  export type RecyclingRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    /**
     * Filter, which RecyclingRecord to fetch.
     */
    where: RecyclingRecordWhereUniqueInput
  }

  /**
   * RecyclingRecord findFirst
   */
  export type RecyclingRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    /**
     * Filter, which RecyclingRecord to fetch.
     */
    where?: RecyclingRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecyclingRecords to fetch.
     */
    orderBy?: RecyclingRecordOrderByWithRelationInput | RecyclingRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RecyclingRecords.
     */
    cursor?: RecyclingRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecyclingRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecyclingRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RecyclingRecords.
     */
    distinct?: RecyclingRecordScalarFieldEnum | RecyclingRecordScalarFieldEnum[]
  }

  /**
   * RecyclingRecord findFirstOrThrow
   */
  export type RecyclingRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    /**
     * Filter, which RecyclingRecord to fetch.
     */
    where?: RecyclingRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecyclingRecords to fetch.
     */
    orderBy?: RecyclingRecordOrderByWithRelationInput | RecyclingRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RecyclingRecords.
     */
    cursor?: RecyclingRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecyclingRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecyclingRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RecyclingRecords.
     */
    distinct?: RecyclingRecordScalarFieldEnum | RecyclingRecordScalarFieldEnum[]
  }

  /**
   * RecyclingRecord findMany
   */
  export type RecyclingRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    /**
     * Filter, which RecyclingRecords to fetch.
     */
    where?: RecyclingRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecyclingRecords to fetch.
     */
    orderBy?: RecyclingRecordOrderByWithRelationInput | RecyclingRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RecyclingRecords.
     */
    cursor?: RecyclingRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecyclingRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecyclingRecords.
     */
    skip?: number
    distinct?: RecyclingRecordScalarFieldEnum | RecyclingRecordScalarFieldEnum[]
  }

  /**
   * RecyclingRecord create
   */
  export type RecyclingRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a RecyclingRecord.
     */
    data: XOR<RecyclingRecordCreateInput, RecyclingRecordUncheckedCreateInput>
  }

  /**
   * RecyclingRecord createMany
   */
  export type RecyclingRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RecyclingRecords.
     */
    data: RecyclingRecordCreateManyInput | RecyclingRecordCreateManyInput[]
  }

  /**
   * RecyclingRecord createManyAndReturn
   */
  export type RecyclingRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RecyclingRecords.
     */
    data: RecyclingRecordCreateManyInput | RecyclingRecordCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RecyclingRecord update
   */
  export type RecyclingRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a RecyclingRecord.
     */
    data: XOR<RecyclingRecordUpdateInput, RecyclingRecordUncheckedUpdateInput>
    /**
     * Choose, which RecyclingRecord to update.
     */
    where: RecyclingRecordWhereUniqueInput
  }

  /**
   * RecyclingRecord updateMany
   */
  export type RecyclingRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RecyclingRecords.
     */
    data: XOR<RecyclingRecordUpdateManyMutationInput, RecyclingRecordUncheckedUpdateManyInput>
    /**
     * Filter which RecyclingRecords to update
     */
    where?: RecyclingRecordWhereInput
  }

  /**
   * RecyclingRecord upsert
   */
  export type RecyclingRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the RecyclingRecord to update in case it exists.
     */
    where: RecyclingRecordWhereUniqueInput
    /**
     * In case the RecyclingRecord found by the `where` argument doesn't exist, create a new RecyclingRecord with this data.
     */
    create: XOR<RecyclingRecordCreateInput, RecyclingRecordUncheckedCreateInput>
    /**
     * In case the RecyclingRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RecyclingRecordUpdateInput, RecyclingRecordUncheckedUpdateInput>
  }

  /**
   * RecyclingRecord delete
   */
  export type RecyclingRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
    /**
     * Filter which RecyclingRecord to delete.
     */
    where: RecyclingRecordWhereUniqueInput
  }

  /**
   * RecyclingRecord deleteMany
   */
  export type RecyclingRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RecyclingRecords to delete
     */
    where?: RecyclingRecordWhereInput
  }

  /**
   * RecyclingRecord without action
   */
  export type RecyclingRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecyclingRecord
     */
    select?: RecyclingRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecyclingRecordInclude<ExtArgs> | null
  }


  /**
   * Model Complaint
   */

  export type AggregateComplaint = {
    _count: ComplaintCountAggregateOutputType | null
    _min: ComplaintMinAggregateOutputType | null
    _max: ComplaintMaxAggregateOutputType | null
  }

  export type ComplaintMinAggregateOutputType = {
    id: string | null
    type: string | null
    location: string | null
    description: string | null
    imageUrl: string | null
    status: string | null
    priority: string | null
    submitterId: string | null
    zoneId: string | null
    assignedToId: string | null
    resolution: string | null
    resolvedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ComplaintMaxAggregateOutputType = {
    id: string | null
    type: string | null
    location: string | null
    description: string | null
    imageUrl: string | null
    status: string | null
    priority: string | null
    submitterId: string | null
    zoneId: string | null
    assignedToId: string | null
    resolution: string | null
    resolvedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ComplaintCountAggregateOutputType = {
    id: number
    type: number
    location: number
    description: number
    imageUrl: number
    status: number
    priority: number
    submitterId: number
    zoneId: number
    assignedToId: number
    resolution: number
    resolvedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ComplaintMinAggregateInputType = {
    id?: true
    type?: true
    location?: true
    description?: true
    imageUrl?: true
    status?: true
    priority?: true
    submitterId?: true
    zoneId?: true
    assignedToId?: true
    resolution?: true
    resolvedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ComplaintMaxAggregateInputType = {
    id?: true
    type?: true
    location?: true
    description?: true
    imageUrl?: true
    status?: true
    priority?: true
    submitterId?: true
    zoneId?: true
    assignedToId?: true
    resolution?: true
    resolvedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ComplaintCountAggregateInputType = {
    id?: true
    type?: true
    location?: true
    description?: true
    imageUrl?: true
    status?: true
    priority?: true
    submitterId?: true
    zoneId?: true
    assignedToId?: true
    resolution?: true
    resolvedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ComplaintAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Complaint to aggregate.
     */
    where?: ComplaintWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Complaints to fetch.
     */
    orderBy?: ComplaintOrderByWithRelationInput | ComplaintOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ComplaintWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Complaints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Complaints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Complaints
    **/
    _count?: true | ComplaintCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ComplaintMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ComplaintMaxAggregateInputType
  }

  export type GetComplaintAggregateType<T extends ComplaintAggregateArgs> = {
        [P in keyof T & keyof AggregateComplaint]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateComplaint[P]>
      : GetScalarType<T[P], AggregateComplaint[P]>
  }




  export type ComplaintGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ComplaintWhereInput
    orderBy?: ComplaintOrderByWithAggregationInput | ComplaintOrderByWithAggregationInput[]
    by: ComplaintScalarFieldEnum[] | ComplaintScalarFieldEnum
    having?: ComplaintScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ComplaintCountAggregateInputType | true
    _min?: ComplaintMinAggregateInputType
    _max?: ComplaintMaxAggregateInputType
  }

  export type ComplaintGroupByOutputType = {
    id: string
    type: string
    location: string
    description: string
    imageUrl: string | null
    status: string
    priority: string
    submitterId: string
    zoneId: string | null
    assignedToId: string | null
    resolution: string | null
    resolvedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: ComplaintCountAggregateOutputType | null
    _min: ComplaintMinAggregateOutputType | null
    _max: ComplaintMaxAggregateOutputType | null
  }

  type GetComplaintGroupByPayload<T extends ComplaintGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ComplaintGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ComplaintGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ComplaintGroupByOutputType[P]>
            : GetScalarType<T[P], ComplaintGroupByOutputType[P]>
        }
      >
    >


  export type ComplaintSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    location?: boolean
    description?: boolean
    imageUrl?: boolean
    status?: boolean
    priority?: boolean
    submitterId?: boolean
    zoneId?: boolean
    assignedToId?: boolean
    resolution?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    submitter?: boolean | UserDefaultArgs<ExtArgs>
    zone?: boolean | Complaint$zoneArgs<ExtArgs>
    assignedTo?: boolean | Complaint$assignedToArgs<ExtArgs>
  }, ExtArgs["result"]["complaint"]>

  export type ComplaintSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    location?: boolean
    description?: boolean
    imageUrl?: boolean
    status?: boolean
    priority?: boolean
    submitterId?: boolean
    zoneId?: boolean
    assignedToId?: boolean
    resolution?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    submitter?: boolean | UserDefaultArgs<ExtArgs>
    zone?: boolean | Complaint$zoneArgs<ExtArgs>
    assignedTo?: boolean | Complaint$assignedToArgs<ExtArgs>
  }, ExtArgs["result"]["complaint"]>

  export type ComplaintSelectScalar = {
    id?: boolean
    type?: boolean
    location?: boolean
    description?: boolean
    imageUrl?: boolean
    status?: boolean
    priority?: boolean
    submitterId?: boolean
    zoneId?: boolean
    assignedToId?: boolean
    resolution?: boolean
    resolvedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ComplaintInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    submitter?: boolean | UserDefaultArgs<ExtArgs>
    zone?: boolean | Complaint$zoneArgs<ExtArgs>
    assignedTo?: boolean | Complaint$assignedToArgs<ExtArgs>
  }
  export type ComplaintIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    submitter?: boolean | UserDefaultArgs<ExtArgs>
    zone?: boolean | Complaint$zoneArgs<ExtArgs>
    assignedTo?: boolean | Complaint$assignedToArgs<ExtArgs>
  }

  export type $ComplaintPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Complaint"
    objects: {
      submitter: Prisma.$UserPayload<ExtArgs>
      zone: Prisma.$ZonePayload<ExtArgs> | null
      assignedTo: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      type: string
      location: string
      description: string
      imageUrl: string | null
      status: string
      priority: string
      submitterId: string
      zoneId: string | null
      assignedToId: string | null
      resolution: string | null
      resolvedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["complaint"]>
    composites: {}
  }

  type ComplaintGetPayload<S extends boolean | null | undefined | ComplaintDefaultArgs> = $Result.GetResult<Prisma.$ComplaintPayload, S>

  type ComplaintCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ComplaintFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ComplaintCountAggregateInputType | true
    }

  export interface ComplaintDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Complaint'], meta: { name: 'Complaint' } }
    /**
     * Find zero or one Complaint that matches the filter.
     * @param {ComplaintFindUniqueArgs} args - Arguments to find a Complaint
     * @example
     * // Get one Complaint
     * const complaint = await prisma.complaint.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ComplaintFindUniqueArgs>(args: SelectSubset<T, ComplaintFindUniqueArgs<ExtArgs>>): Prisma__ComplaintClient<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Complaint that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ComplaintFindUniqueOrThrowArgs} args - Arguments to find a Complaint
     * @example
     * // Get one Complaint
     * const complaint = await prisma.complaint.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ComplaintFindUniqueOrThrowArgs>(args: SelectSubset<T, ComplaintFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ComplaintClient<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Complaint that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComplaintFindFirstArgs} args - Arguments to find a Complaint
     * @example
     * // Get one Complaint
     * const complaint = await prisma.complaint.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ComplaintFindFirstArgs>(args?: SelectSubset<T, ComplaintFindFirstArgs<ExtArgs>>): Prisma__ComplaintClient<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Complaint that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComplaintFindFirstOrThrowArgs} args - Arguments to find a Complaint
     * @example
     * // Get one Complaint
     * const complaint = await prisma.complaint.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ComplaintFindFirstOrThrowArgs>(args?: SelectSubset<T, ComplaintFindFirstOrThrowArgs<ExtArgs>>): Prisma__ComplaintClient<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Complaints that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComplaintFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Complaints
     * const complaints = await prisma.complaint.findMany()
     * 
     * // Get first 10 Complaints
     * const complaints = await prisma.complaint.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const complaintWithIdOnly = await prisma.complaint.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ComplaintFindManyArgs>(args?: SelectSubset<T, ComplaintFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Complaint.
     * @param {ComplaintCreateArgs} args - Arguments to create a Complaint.
     * @example
     * // Create one Complaint
     * const Complaint = await prisma.complaint.create({
     *   data: {
     *     // ... data to create a Complaint
     *   }
     * })
     * 
     */
    create<T extends ComplaintCreateArgs>(args: SelectSubset<T, ComplaintCreateArgs<ExtArgs>>): Prisma__ComplaintClient<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Complaints.
     * @param {ComplaintCreateManyArgs} args - Arguments to create many Complaints.
     * @example
     * // Create many Complaints
     * const complaint = await prisma.complaint.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ComplaintCreateManyArgs>(args?: SelectSubset<T, ComplaintCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Complaints and returns the data saved in the database.
     * @param {ComplaintCreateManyAndReturnArgs} args - Arguments to create many Complaints.
     * @example
     * // Create many Complaints
     * const complaint = await prisma.complaint.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Complaints and only return the `id`
     * const complaintWithIdOnly = await prisma.complaint.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ComplaintCreateManyAndReturnArgs>(args?: SelectSubset<T, ComplaintCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Complaint.
     * @param {ComplaintDeleteArgs} args - Arguments to delete one Complaint.
     * @example
     * // Delete one Complaint
     * const Complaint = await prisma.complaint.delete({
     *   where: {
     *     // ... filter to delete one Complaint
     *   }
     * })
     * 
     */
    delete<T extends ComplaintDeleteArgs>(args: SelectSubset<T, ComplaintDeleteArgs<ExtArgs>>): Prisma__ComplaintClient<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Complaint.
     * @param {ComplaintUpdateArgs} args - Arguments to update one Complaint.
     * @example
     * // Update one Complaint
     * const complaint = await prisma.complaint.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ComplaintUpdateArgs>(args: SelectSubset<T, ComplaintUpdateArgs<ExtArgs>>): Prisma__ComplaintClient<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Complaints.
     * @param {ComplaintDeleteManyArgs} args - Arguments to filter Complaints to delete.
     * @example
     * // Delete a few Complaints
     * const { count } = await prisma.complaint.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ComplaintDeleteManyArgs>(args?: SelectSubset<T, ComplaintDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Complaints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComplaintUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Complaints
     * const complaint = await prisma.complaint.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ComplaintUpdateManyArgs>(args: SelectSubset<T, ComplaintUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Complaint.
     * @param {ComplaintUpsertArgs} args - Arguments to update or create a Complaint.
     * @example
     * // Update or create a Complaint
     * const complaint = await prisma.complaint.upsert({
     *   create: {
     *     // ... data to create a Complaint
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Complaint we want to update
     *   }
     * })
     */
    upsert<T extends ComplaintUpsertArgs>(args: SelectSubset<T, ComplaintUpsertArgs<ExtArgs>>): Prisma__ComplaintClient<$Result.GetResult<Prisma.$ComplaintPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Complaints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComplaintCountArgs} args - Arguments to filter Complaints to count.
     * @example
     * // Count the number of Complaints
     * const count = await prisma.complaint.count({
     *   where: {
     *     // ... the filter for the Complaints we want to count
     *   }
     * })
    **/
    count<T extends ComplaintCountArgs>(
      args?: Subset<T, ComplaintCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ComplaintCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Complaint.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComplaintAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ComplaintAggregateArgs>(args: Subset<T, ComplaintAggregateArgs>): Prisma.PrismaPromise<GetComplaintAggregateType<T>>

    /**
     * Group by Complaint.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComplaintGroupByArgs} args - Group by arguments.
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
      T extends ComplaintGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ComplaintGroupByArgs['orderBy'] }
        : { orderBy?: ComplaintGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ComplaintGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetComplaintGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Complaint model
   */
  readonly fields: ComplaintFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Complaint.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ComplaintClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    submitter<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    zone<T extends Complaint$zoneArgs<ExtArgs> = {}>(args?: Subset<T, Complaint$zoneArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    assignedTo<T extends Complaint$assignedToArgs<ExtArgs> = {}>(args?: Subset<T, Complaint$assignedToArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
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
   * Fields of the Complaint model
   */ 
  interface ComplaintFieldRefs {
    readonly id: FieldRef<"Complaint", 'String'>
    readonly type: FieldRef<"Complaint", 'String'>
    readonly location: FieldRef<"Complaint", 'String'>
    readonly description: FieldRef<"Complaint", 'String'>
    readonly imageUrl: FieldRef<"Complaint", 'String'>
    readonly status: FieldRef<"Complaint", 'String'>
    readonly priority: FieldRef<"Complaint", 'String'>
    readonly submitterId: FieldRef<"Complaint", 'String'>
    readonly zoneId: FieldRef<"Complaint", 'String'>
    readonly assignedToId: FieldRef<"Complaint", 'String'>
    readonly resolution: FieldRef<"Complaint", 'String'>
    readonly resolvedAt: FieldRef<"Complaint", 'DateTime'>
    readonly createdAt: FieldRef<"Complaint", 'DateTime'>
    readonly updatedAt: FieldRef<"Complaint", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Complaint findUnique
   */
  export type ComplaintFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    /**
     * Filter, which Complaint to fetch.
     */
    where: ComplaintWhereUniqueInput
  }

  /**
   * Complaint findUniqueOrThrow
   */
  export type ComplaintFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    /**
     * Filter, which Complaint to fetch.
     */
    where: ComplaintWhereUniqueInput
  }

  /**
   * Complaint findFirst
   */
  export type ComplaintFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    /**
     * Filter, which Complaint to fetch.
     */
    where?: ComplaintWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Complaints to fetch.
     */
    orderBy?: ComplaintOrderByWithRelationInput | ComplaintOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Complaints.
     */
    cursor?: ComplaintWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Complaints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Complaints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Complaints.
     */
    distinct?: ComplaintScalarFieldEnum | ComplaintScalarFieldEnum[]
  }

  /**
   * Complaint findFirstOrThrow
   */
  export type ComplaintFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    /**
     * Filter, which Complaint to fetch.
     */
    where?: ComplaintWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Complaints to fetch.
     */
    orderBy?: ComplaintOrderByWithRelationInput | ComplaintOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Complaints.
     */
    cursor?: ComplaintWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Complaints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Complaints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Complaints.
     */
    distinct?: ComplaintScalarFieldEnum | ComplaintScalarFieldEnum[]
  }

  /**
   * Complaint findMany
   */
  export type ComplaintFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    /**
     * Filter, which Complaints to fetch.
     */
    where?: ComplaintWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Complaints to fetch.
     */
    orderBy?: ComplaintOrderByWithRelationInput | ComplaintOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Complaints.
     */
    cursor?: ComplaintWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Complaints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Complaints.
     */
    skip?: number
    distinct?: ComplaintScalarFieldEnum | ComplaintScalarFieldEnum[]
  }

  /**
   * Complaint create
   */
  export type ComplaintCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    /**
     * The data needed to create a Complaint.
     */
    data: XOR<ComplaintCreateInput, ComplaintUncheckedCreateInput>
  }

  /**
   * Complaint createMany
   */
  export type ComplaintCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Complaints.
     */
    data: ComplaintCreateManyInput | ComplaintCreateManyInput[]
  }

  /**
   * Complaint createManyAndReturn
   */
  export type ComplaintCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Complaints.
     */
    data: ComplaintCreateManyInput | ComplaintCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Complaint update
   */
  export type ComplaintUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    /**
     * The data needed to update a Complaint.
     */
    data: XOR<ComplaintUpdateInput, ComplaintUncheckedUpdateInput>
    /**
     * Choose, which Complaint to update.
     */
    where: ComplaintWhereUniqueInput
  }

  /**
   * Complaint updateMany
   */
  export type ComplaintUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Complaints.
     */
    data: XOR<ComplaintUpdateManyMutationInput, ComplaintUncheckedUpdateManyInput>
    /**
     * Filter which Complaints to update
     */
    where?: ComplaintWhereInput
  }

  /**
   * Complaint upsert
   */
  export type ComplaintUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    /**
     * The filter to search for the Complaint to update in case it exists.
     */
    where: ComplaintWhereUniqueInput
    /**
     * In case the Complaint found by the `where` argument doesn't exist, create a new Complaint with this data.
     */
    create: XOR<ComplaintCreateInput, ComplaintUncheckedCreateInput>
    /**
     * In case the Complaint was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ComplaintUpdateInput, ComplaintUncheckedUpdateInput>
  }

  /**
   * Complaint delete
   */
  export type ComplaintDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
    /**
     * Filter which Complaint to delete.
     */
    where: ComplaintWhereUniqueInput
  }

  /**
   * Complaint deleteMany
   */
  export type ComplaintDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Complaints to delete
     */
    where?: ComplaintWhereInput
  }

  /**
   * Complaint.zone
   */
  export type Complaint$zoneArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    where?: ZoneWhereInput
  }

  /**
   * Complaint.assignedTo
   */
  export type Complaint$assignedToArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * Complaint without action
   */
  export type ComplaintDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Complaint
     */
    select?: ComplaintSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComplaintInclude<ExtArgs> | null
  }


  /**
   * Model ActivityLog
   */

  export type AggregateActivityLog = {
    _count: ActivityLogCountAggregateOutputType | null
    _min: ActivityLogMinAggregateOutputType | null
    _max: ActivityLogMaxAggregateOutputType | null
  }

  export type ActivityLogMinAggregateOutputType = {
    id: string | null
    action: string | null
    entityType: string | null
    entityId: string | null
    userId: string | null
    details: string | null
    ipAddress: string | null
    createdAt: Date | null
  }

  export type ActivityLogMaxAggregateOutputType = {
    id: string | null
    action: string | null
    entityType: string | null
    entityId: string | null
    userId: string | null
    details: string | null
    ipAddress: string | null
    createdAt: Date | null
  }

  export type ActivityLogCountAggregateOutputType = {
    id: number
    action: number
    entityType: number
    entityId: number
    userId: number
    details: number
    ipAddress: number
    createdAt: number
    _all: number
  }


  export type ActivityLogMinAggregateInputType = {
    id?: true
    action?: true
    entityType?: true
    entityId?: true
    userId?: true
    details?: true
    ipAddress?: true
    createdAt?: true
  }

  export type ActivityLogMaxAggregateInputType = {
    id?: true
    action?: true
    entityType?: true
    entityId?: true
    userId?: true
    details?: true
    ipAddress?: true
    createdAt?: true
  }

  export type ActivityLogCountAggregateInputType = {
    id?: true
    action?: true
    entityType?: true
    entityId?: true
    userId?: true
    details?: true
    ipAddress?: true
    createdAt?: true
    _all?: true
  }

  export type ActivityLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ActivityLog to aggregate.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ActivityLogs
    **/
    _count?: true | ActivityLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ActivityLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ActivityLogMaxAggregateInputType
  }

  export type GetActivityLogAggregateType<T extends ActivityLogAggregateArgs> = {
        [P in keyof T & keyof AggregateActivityLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateActivityLog[P]>
      : GetScalarType<T[P], AggregateActivityLog[P]>
  }




  export type ActivityLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ActivityLogWhereInput
    orderBy?: ActivityLogOrderByWithAggregationInput | ActivityLogOrderByWithAggregationInput[]
    by: ActivityLogScalarFieldEnum[] | ActivityLogScalarFieldEnum
    having?: ActivityLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ActivityLogCountAggregateInputType | true
    _min?: ActivityLogMinAggregateInputType
    _max?: ActivityLogMaxAggregateInputType
  }

  export type ActivityLogGroupByOutputType = {
    id: string
    action: string
    entityType: string
    entityId: string | null
    userId: string
    details: string | null
    ipAddress: string | null
    createdAt: Date
    _count: ActivityLogCountAggregateOutputType | null
    _min: ActivityLogMinAggregateOutputType | null
    _max: ActivityLogMaxAggregateOutputType | null
  }

  type GetActivityLogGroupByPayload<T extends ActivityLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ActivityLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ActivityLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ActivityLogGroupByOutputType[P]>
            : GetScalarType<T[P], ActivityLogGroupByOutputType[P]>
        }
      >
    >


  export type ActivityLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    userId?: boolean
    details?: boolean
    ipAddress?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["activityLog"]>

  export type ActivityLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    userId?: boolean
    details?: boolean
    ipAddress?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["activityLog"]>

  export type ActivityLogSelectScalar = {
    id?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    userId?: boolean
    details?: boolean
    ipAddress?: boolean
    createdAt?: boolean
  }

  export type ActivityLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ActivityLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ActivityLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ActivityLog"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      action: string
      entityType: string
      entityId: string | null
      userId: string
      details: string | null
      ipAddress: string | null
      createdAt: Date
    }, ExtArgs["result"]["activityLog"]>
    composites: {}
  }

  type ActivityLogGetPayload<S extends boolean | null | undefined | ActivityLogDefaultArgs> = $Result.GetResult<Prisma.$ActivityLogPayload, S>

  type ActivityLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ActivityLogFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ActivityLogCountAggregateInputType | true
    }

  export interface ActivityLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ActivityLog'], meta: { name: 'ActivityLog' } }
    /**
     * Find zero or one ActivityLog that matches the filter.
     * @param {ActivityLogFindUniqueArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ActivityLogFindUniqueArgs>(args: SelectSubset<T, ActivityLogFindUniqueArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ActivityLog that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ActivityLogFindUniqueOrThrowArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ActivityLogFindUniqueOrThrowArgs>(args: SelectSubset<T, ActivityLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ActivityLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogFindFirstArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ActivityLogFindFirstArgs>(args?: SelectSubset<T, ActivityLogFindFirstArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ActivityLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogFindFirstOrThrowArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ActivityLogFindFirstOrThrowArgs>(args?: SelectSubset<T, ActivityLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ActivityLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ActivityLogs
     * const activityLogs = await prisma.activityLog.findMany()
     * 
     * // Get first 10 ActivityLogs
     * const activityLogs = await prisma.activityLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const activityLogWithIdOnly = await prisma.activityLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ActivityLogFindManyArgs>(args?: SelectSubset<T, ActivityLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ActivityLog.
     * @param {ActivityLogCreateArgs} args - Arguments to create a ActivityLog.
     * @example
     * // Create one ActivityLog
     * const ActivityLog = await prisma.activityLog.create({
     *   data: {
     *     // ... data to create a ActivityLog
     *   }
     * })
     * 
     */
    create<T extends ActivityLogCreateArgs>(args: SelectSubset<T, ActivityLogCreateArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ActivityLogs.
     * @param {ActivityLogCreateManyArgs} args - Arguments to create many ActivityLogs.
     * @example
     * // Create many ActivityLogs
     * const activityLog = await prisma.activityLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ActivityLogCreateManyArgs>(args?: SelectSubset<T, ActivityLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ActivityLogs and returns the data saved in the database.
     * @param {ActivityLogCreateManyAndReturnArgs} args - Arguments to create many ActivityLogs.
     * @example
     * // Create many ActivityLogs
     * const activityLog = await prisma.activityLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ActivityLogs and only return the `id`
     * const activityLogWithIdOnly = await prisma.activityLog.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ActivityLogCreateManyAndReturnArgs>(args?: SelectSubset<T, ActivityLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ActivityLog.
     * @param {ActivityLogDeleteArgs} args - Arguments to delete one ActivityLog.
     * @example
     * // Delete one ActivityLog
     * const ActivityLog = await prisma.activityLog.delete({
     *   where: {
     *     // ... filter to delete one ActivityLog
     *   }
     * })
     * 
     */
    delete<T extends ActivityLogDeleteArgs>(args: SelectSubset<T, ActivityLogDeleteArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ActivityLog.
     * @param {ActivityLogUpdateArgs} args - Arguments to update one ActivityLog.
     * @example
     * // Update one ActivityLog
     * const activityLog = await prisma.activityLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ActivityLogUpdateArgs>(args: SelectSubset<T, ActivityLogUpdateArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ActivityLogs.
     * @param {ActivityLogDeleteManyArgs} args - Arguments to filter ActivityLogs to delete.
     * @example
     * // Delete a few ActivityLogs
     * const { count } = await prisma.activityLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ActivityLogDeleteManyArgs>(args?: SelectSubset<T, ActivityLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ActivityLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ActivityLogs
     * const activityLog = await prisma.activityLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ActivityLogUpdateManyArgs>(args: SelectSubset<T, ActivityLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ActivityLog.
     * @param {ActivityLogUpsertArgs} args - Arguments to update or create a ActivityLog.
     * @example
     * // Update or create a ActivityLog
     * const activityLog = await prisma.activityLog.upsert({
     *   create: {
     *     // ... data to create a ActivityLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ActivityLog we want to update
     *   }
     * })
     */
    upsert<T extends ActivityLogUpsertArgs>(args: SelectSubset<T, ActivityLogUpsertArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ActivityLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogCountArgs} args - Arguments to filter ActivityLogs to count.
     * @example
     * // Count the number of ActivityLogs
     * const count = await prisma.activityLog.count({
     *   where: {
     *     // ... the filter for the ActivityLogs we want to count
     *   }
     * })
    **/
    count<T extends ActivityLogCountArgs>(
      args?: Subset<T, ActivityLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ActivityLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ActivityLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ActivityLogAggregateArgs>(args: Subset<T, ActivityLogAggregateArgs>): Prisma.PrismaPromise<GetActivityLogAggregateType<T>>

    /**
     * Group by ActivityLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogGroupByArgs} args - Group by arguments.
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
      T extends ActivityLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ActivityLogGroupByArgs['orderBy'] }
        : { orderBy?: ActivityLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ActivityLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetActivityLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ActivityLog model
   */
  readonly fields: ActivityLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ActivityLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ActivityLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the ActivityLog model
   */ 
  interface ActivityLogFieldRefs {
    readonly id: FieldRef<"ActivityLog", 'String'>
    readonly action: FieldRef<"ActivityLog", 'String'>
    readonly entityType: FieldRef<"ActivityLog", 'String'>
    readonly entityId: FieldRef<"ActivityLog", 'String'>
    readonly userId: FieldRef<"ActivityLog", 'String'>
    readonly details: FieldRef<"ActivityLog", 'String'>
    readonly ipAddress: FieldRef<"ActivityLog", 'String'>
    readonly createdAt: FieldRef<"ActivityLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ActivityLog findUnique
   */
  export type ActivityLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog findUniqueOrThrow
   */
  export type ActivityLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog findFirst
   */
  export type ActivityLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ActivityLogs.
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ActivityLogs.
     */
    distinct?: ActivityLogScalarFieldEnum | ActivityLogScalarFieldEnum[]
  }

  /**
   * ActivityLog findFirstOrThrow
   */
  export type ActivityLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ActivityLogs.
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ActivityLogs.
     */
    distinct?: ActivityLogScalarFieldEnum | ActivityLogScalarFieldEnum[]
  }

  /**
   * ActivityLog findMany
   */
  export type ActivityLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
    /**
     * Filter, which ActivityLogs to fetch.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ActivityLogs.
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    distinct?: ActivityLogScalarFieldEnum | ActivityLogScalarFieldEnum[]
  }

  /**
   * ActivityLog create
   */
  export type ActivityLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
    /**
     * The data needed to create a ActivityLog.
     */
    data: XOR<ActivityLogCreateInput, ActivityLogUncheckedCreateInput>
  }

  /**
   * ActivityLog createMany
   */
  export type ActivityLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ActivityLogs.
     */
    data: ActivityLogCreateManyInput | ActivityLogCreateManyInput[]
  }

  /**
   * ActivityLog createManyAndReturn
   */
  export type ActivityLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ActivityLogs.
     */
    data: ActivityLogCreateManyInput | ActivityLogCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ActivityLog update
   */
  export type ActivityLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
    /**
     * The data needed to update a ActivityLog.
     */
    data: XOR<ActivityLogUpdateInput, ActivityLogUncheckedUpdateInput>
    /**
     * Choose, which ActivityLog to update.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog updateMany
   */
  export type ActivityLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ActivityLogs.
     */
    data: XOR<ActivityLogUpdateManyMutationInput, ActivityLogUncheckedUpdateManyInput>
    /**
     * Filter which ActivityLogs to update
     */
    where?: ActivityLogWhereInput
  }

  /**
   * ActivityLog upsert
   */
  export type ActivityLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
    /**
     * The filter to search for the ActivityLog to update in case it exists.
     */
    where: ActivityLogWhereUniqueInput
    /**
     * In case the ActivityLog found by the `where` argument doesn't exist, create a new ActivityLog with this data.
     */
    create: XOR<ActivityLogCreateInput, ActivityLogUncheckedCreateInput>
    /**
     * In case the ActivityLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ActivityLogUpdateInput, ActivityLogUncheckedUpdateInput>
  }

  /**
   * ActivityLog delete
   */
  export type ActivityLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
    /**
     * Filter which ActivityLog to delete.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog deleteMany
   */
  export type ActivityLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ActivityLogs to delete
     */
    where?: ActivityLogWhereInput
  }

  /**
   * ActivityLog without action
   */
  export type ActivityLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivityLogInclude<ExtArgs> | null
  }


  /**
   * Model SystemSettings
   */

  export type AggregateSystemSettings = {
    _count: SystemSettingsCountAggregateOutputType | null
    _min: SystemSettingsMinAggregateOutputType | null
    _max: SystemSettingsMaxAggregateOutputType | null
  }

  export type SystemSettingsMinAggregateOutputType = {
    id: string | null
    businessName: string | null
    address: string | null
    phone: string | null
    email: string | null
    logoUrl: string | null
    timezone: string | null
    currency: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SystemSettingsMaxAggregateOutputType = {
    id: string | null
    businessName: string | null
    address: string | null
    phone: string | null
    email: string | null
    logoUrl: string | null
    timezone: string | null
    currency: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SystemSettingsCountAggregateOutputType = {
    id: number
    businessName: number
    address: number
    phone: number
    email: number
    logoUrl: number
    timezone: number
    currency: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SystemSettingsMinAggregateInputType = {
    id?: true
    businessName?: true
    address?: true
    phone?: true
    email?: true
    logoUrl?: true
    timezone?: true
    currency?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SystemSettingsMaxAggregateInputType = {
    id?: true
    businessName?: true
    address?: true
    phone?: true
    email?: true
    logoUrl?: true
    timezone?: true
    currency?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SystemSettingsCountAggregateInputType = {
    id?: true
    businessName?: true
    address?: true
    phone?: true
    email?: true
    logoUrl?: true
    timezone?: true
    currency?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SystemSettingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemSettings to aggregate.
     */
    where?: SystemSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemSettings to fetch.
     */
    orderBy?: SystemSettingsOrderByWithRelationInput | SystemSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SystemSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SystemSettings
    **/
    _count?: true | SystemSettingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SystemSettingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SystemSettingsMaxAggregateInputType
  }

  export type GetSystemSettingsAggregateType<T extends SystemSettingsAggregateArgs> = {
        [P in keyof T & keyof AggregateSystemSettings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSystemSettings[P]>
      : GetScalarType<T[P], AggregateSystemSettings[P]>
  }




  export type SystemSettingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SystemSettingsWhereInput
    orderBy?: SystemSettingsOrderByWithAggregationInput | SystemSettingsOrderByWithAggregationInput[]
    by: SystemSettingsScalarFieldEnum[] | SystemSettingsScalarFieldEnum
    having?: SystemSettingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SystemSettingsCountAggregateInputType | true
    _min?: SystemSettingsMinAggregateInputType
    _max?: SystemSettingsMaxAggregateInputType
  }

  export type SystemSettingsGroupByOutputType = {
    id: string
    businessName: string
    address: string | null
    phone: string | null
    email: string | null
    logoUrl: string | null
    timezone: string
    currency: string
    createdAt: Date
    updatedAt: Date
    _count: SystemSettingsCountAggregateOutputType | null
    _min: SystemSettingsMinAggregateOutputType | null
    _max: SystemSettingsMaxAggregateOutputType | null
  }

  type GetSystemSettingsGroupByPayload<T extends SystemSettingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SystemSettingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SystemSettingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SystemSettingsGroupByOutputType[P]>
            : GetScalarType<T[P], SystemSettingsGroupByOutputType[P]>
        }
      >
    >


  export type SystemSettingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessName?: boolean
    address?: boolean
    phone?: boolean
    email?: boolean
    logoUrl?: boolean
    timezone?: boolean
    currency?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["systemSettings"]>

  export type SystemSettingsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessName?: boolean
    address?: boolean
    phone?: boolean
    email?: boolean
    logoUrl?: boolean
    timezone?: boolean
    currency?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["systemSettings"]>

  export type SystemSettingsSelectScalar = {
    id?: boolean
    businessName?: boolean
    address?: boolean
    phone?: boolean
    email?: boolean
    logoUrl?: boolean
    timezone?: boolean
    currency?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $SystemSettingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SystemSettings"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      businessName: string
      address: string | null
      phone: string | null
      email: string | null
      logoUrl: string | null
      timezone: string
      currency: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["systemSettings"]>
    composites: {}
  }

  type SystemSettingsGetPayload<S extends boolean | null | undefined | SystemSettingsDefaultArgs> = $Result.GetResult<Prisma.$SystemSettingsPayload, S>

  type SystemSettingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SystemSettingsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SystemSettingsCountAggregateInputType | true
    }

  export interface SystemSettingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SystemSettings'], meta: { name: 'SystemSettings' } }
    /**
     * Find zero or one SystemSettings that matches the filter.
     * @param {SystemSettingsFindUniqueArgs} args - Arguments to find a SystemSettings
     * @example
     * // Get one SystemSettings
     * const systemSettings = await prisma.systemSettings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SystemSettingsFindUniqueArgs>(args: SelectSubset<T, SystemSettingsFindUniqueArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SystemSettings that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SystemSettingsFindUniqueOrThrowArgs} args - Arguments to find a SystemSettings
     * @example
     * // Get one SystemSettings
     * const systemSettings = await prisma.systemSettings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SystemSettingsFindUniqueOrThrowArgs>(args: SelectSubset<T, SystemSettingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SystemSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsFindFirstArgs} args - Arguments to find a SystemSettings
     * @example
     * // Get one SystemSettings
     * const systemSettings = await prisma.systemSettings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SystemSettingsFindFirstArgs>(args?: SelectSubset<T, SystemSettingsFindFirstArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SystemSettings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsFindFirstOrThrowArgs} args - Arguments to find a SystemSettings
     * @example
     * // Get one SystemSettings
     * const systemSettings = await prisma.systemSettings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SystemSettingsFindFirstOrThrowArgs>(args?: SelectSubset<T, SystemSettingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SystemSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SystemSettings
     * const systemSettings = await prisma.systemSettings.findMany()
     * 
     * // Get first 10 SystemSettings
     * const systemSettings = await prisma.systemSettings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const systemSettingsWithIdOnly = await prisma.systemSettings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SystemSettingsFindManyArgs>(args?: SelectSubset<T, SystemSettingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SystemSettings.
     * @param {SystemSettingsCreateArgs} args - Arguments to create a SystemSettings.
     * @example
     * // Create one SystemSettings
     * const SystemSettings = await prisma.systemSettings.create({
     *   data: {
     *     // ... data to create a SystemSettings
     *   }
     * })
     * 
     */
    create<T extends SystemSettingsCreateArgs>(args: SelectSubset<T, SystemSettingsCreateArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SystemSettings.
     * @param {SystemSettingsCreateManyArgs} args - Arguments to create many SystemSettings.
     * @example
     * // Create many SystemSettings
     * const systemSettings = await prisma.systemSettings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SystemSettingsCreateManyArgs>(args?: SelectSubset<T, SystemSettingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SystemSettings and returns the data saved in the database.
     * @param {SystemSettingsCreateManyAndReturnArgs} args - Arguments to create many SystemSettings.
     * @example
     * // Create many SystemSettings
     * const systemSettings = await prisma.systemSettings.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SystemSettings and only return the `id`
     * const systemSettingsWithIdOnly = await prisma.systemSettings.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SystemSettingsCreateManyAndReturnArgs>(args?: SelectSubset<T, SystemSettingsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SystemSettings.
     * @param {SystemSettingsDeleteArgs} args - Arguments to delete one SystemSettings.
     * @example
     * // Delete one SystemSettings
     * const SystemSettings = await prisma.systemSettings.delete({
     *   where: {
     *     // ... filter to delete one SystemSettings
     *   }
     * })
     * 
     */
    delete<T extends SystemSettingsDeleteArgs>(args: SelectSubset<T, SystemSettingsDeleteArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SystemSettings.
     * @param {SystemSettingsUpdateArgs} args - Arguments to update one SystemSettings.
     * @example
     * // Update one SystemSettings
     * const systemSettings = await prisma.systemSettings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SystemSettingsUpdateArgs>(args: SelectSubset<T, SystemSettingsUpdateArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SystemSettings.
     * @param {SystemSettingsDeleteManyArgs} args - Arguments to filter SystemSettings to delete.
     * @example
     * // Delete a few SystemSettings
     * const { count } = await prisma.systemSettings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SystemSettingsDeleteManyArgs>(args?: SelectSubset<T, SystemSettingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SystemSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SystemSettings
     * const systemSettings = await prisma.systemSettings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SystemSettingsUpdateManyArgs>(args: SelectSubset<T, SystemSettingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SystemSettings.
     * @param {SystemSettingsUpsertArgs} args - Arguments to update or create a SystemSettings.
     * @example
     * // Update or create a SystemSettings
     * const systemSettings = await prisma.systemSettings.upsert({
     *   create: {
     *     // ... data to create a SystemSettings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SystemSettings we want to update
     *   }
     * })
     */
    upsert<T extends SystemSettingsUpsertArgs>(args: SelectSubset<T, SystemSettingsUpsertArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SystemSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsCountArgs} args - Arguments to filter SystemSettings to count.
     * @example
     * // Count the number of SystemSettings
     * const count = await prisma.systemSettings.count({
     *   where: {
     *     // ... the filter for the SystemSettings we want to count
     *   }
     * })
    **/
    count<T extends SystemSettingsCountArgs>(
      args?: Subset<T, SystemSettingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SystemSettingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SystemSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SystemSettingsAggregateArgs>(args: Subset<T, SystemSettingsAggregateArgs>): Prisma.PrismaPromise<GetSystemSettingsAggregateType<T>>

    /**
     * Group by SystemSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsGroupByArgs} args - Group by arguments.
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
      T extends SystemSettingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SystemSettingsGroupByArgs['orderBy'] }
        : { orderBy?: SystemSettingsGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SystemSettingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSystemSettingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SystemSettings model
   */
  readonly fields: SystemSettingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SystemSettings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SystemSettingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the SystemSettings model
   */ 
  interface SystemSettingsFieldRefs {
    readonly id: FieldRef<"SystemSettings", 'String'>
    readonly businessName: FieldRef<"SystemSettings", 'String'>
    readonly address: FieldRef<"SystemSettings", 'String'>
    readonly phone: FieldRef<"SystemSettings", 'String'>
    readonly email: FieldRef<"SystemSettings", 'String'>
    readonly logoUrl: FieldRef<"SystemSettings", 'String'>
    readonly timezone: FieldRef<"SystemSettings", 'String'>
    readonly currency: FieldRef<"SystemSettings", 'String'>
    readonly createdAt: FieldRef<"SystemSettings", 'DateTime'>
    readonly updatedAt: FieldRef<"SystemSettings", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SystemSettings findUnique
   */
  export type SystemSettingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SystemSettings to fetch.
     */
    where: SystemSettingsWhereUniqueInput
  }

  /**
   * SystemSettings findUniqueOrThrow
   */
  export type SystemSettingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SystemSettings to fetch.
     */
    where: SystemSettingsWhereUniqueInput
  }

  /**
   * SystemSettings findFirst
   */
  export type SystemSettingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SystemSettings to fetch.
     */
    where?: SystemSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemSettings to fetch.
     */
    orderBy?: SystemSettingsOrderByWithRelationInput | SystemSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemSettings.
     */
    cursor?: SystemSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemSettings.
     */
    distinct?: SystemSettingsScalarFieldEnum | SystemSettingsScalarFieldEnum[]
  }

  /**
   * SystemSettings findFirstOrThrow
   */
  export type SystemSettingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SystemSettings to fetch.
     */
    where?: SystemSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemSettings to fetch.
     */
    orderBy?: SystemSettingsOrderByWithRelationInput | SystemSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemSettings.
     */
    cursor?: SystemSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemSettings.
     */
    distinct?: SystemSettingsScalarFieldEnum | SystemSettingsScalarFieldEnum[]
  }

  /**
   * SystemSettings findMany
   */
  export type SystemSettingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SystemSettings to fetch.
     */
    where?: SystemSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemSettings to fetch.
     */
    orderBy?: SystemSettingsOrderByWithRelationInput | SystemSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SystemSettings.
     */
    cursor?: SystemSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemSettings.
     */
    skip?: number
    distinct?: SystemSettingsScalarFieldEnum | SystemSettingsScalarFieldEnum[]
  }

  /**
   * SystemSettings create
   */
  export type SystemSettingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * The data needed to create a SystemSettings.
     */
    data: XOR<SystemSettingsCreateInput, SystemSettingsUncheckedCreateInput>
  }

  /**
   * SystemSettings createMany
   */
  export type SystemSettingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SystemSettings.
     */
    data: SystemSettingsCreateManyInput | SystemSettingsCreateManyInput[]
  }

  /**
   * SystemSettings createManyAndReturn
   */
  export type SystemSettingsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SystemSettings.
     */
    data: SystemSettingsCreateManyInput | SystemSettingsCreateManyInput[]
  }

  /**
   * SystemSettings update
   */
  export type SystemSettingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * The data needed to update a SystemSettings.
     */
    data: XOR<SystemSettingsUpdateInput, SystemSettingsUncheckedUpdateInput>
    /**
     * Choose, which SystemSettings to update.
     */
    where: SystemSettingsWhereUniqueInput
  }

  /**
   * SystemSettings updateMany
   */
  export type SystemSettingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SystemSettings.
     */
    data: XOR<SystemSettingsUpdateManyMutationInput, SystemSettingsUncheckedUpdateManyInput>
    /**
     * Filter which SystemSettings to update
     */
    where?: SystemSettingsWhereInput
  }

  /**
   * SystemSettings upsert
   */
  export type SystemSettingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * The filter to search for the SystemSettings to update in case it exists.
     */
    where: SystemSettingsWhereUniqueInput
    /**
     * In case the SystemSettings found by the `where` argument doesn't exist, create a new SystemSettings with this data.
     */
    create: XOR<SystemSettingsCreateInput, SystemSettingsUncheckedCreateInput>
    /**
     * In case the SystemSettings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SystemSettingsUpdateInput, SystemSettingsUncheckedUpdateInput>
  }

  /**
   * SystemSettings delete
   */
  export type SystemSettingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter which SystemSettings to delete.
     */
    where: SystemSettingsWhereUniqueInput
  }

  /**
   * SystemSettings deleteMany
   */
  export type SystemSettingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemSettings to delete
     */
    where?: SystemSettingsWhereInput
  }

  /**
   * SystemSettings without action
   */
  export type SystemSettingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    name: 'name',
    role: 'role',
    phone: 'phone',
    address: 'address',
    zoneId: 'zoneId',
    isActive: 'isActive',
    avatarUrl: 'avatarUrl',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ZoneScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ZoneScalarFieldEnum = (typeof ZoneScalarFieldEnum)[keyof typeof ZoneScalarFieldEnum]


  export const CollectionPointScalarFieldEnum: {
    id: 'id',
    name: 'name',
    type: 'type',
    address: 'address',
    latitude: 'latitude',
    longitude: 'longitude',
    zoneId: 'zoneId',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CollectionPointScalarFieldEnum = (typeof CollectionPointScalarFieldEnum)[keyof typeof CollectionPointScalarFieldEnum]


  export const WasteScheduleScalarFieldEnum: {
    id: 'id',
    date: 'date',
    wasteType: 'wasteType',
    status: 'status',
    zoneId: 'zoneId',
    collectorId: 'collectorId',
    notes: 'notes',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WasteScheduleScalarFieldEnum = (typeof WasteScheduleScalarFieldEnum)[keyof typeof WasteScheduleScalarFieldEnum]


  export const CollectionScalarFieldEnum: {
    id: 'id',
    scheduleId: 'scheduleId',
    collectionPointId: 'collectionPointId',
    collectorId: 'collectorId',
    status: 'status',
    wasteType: 'wasteType',
    quantity: 'quantity',
    unit: 'unit',
    remarks: 'remarks',
    collectedAt: 'collectedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CollectionScalarFieldEnum = (typeof CollectionScalarFieldEnum)[keyof typeof CollectionScalarFieldEnum]


  export const RecyclingCenterScalarFieldEnum: {
    id: 'id',
    name: 'name',
    address: 'address',
    phone: 'phone',
    email: 'email',
    wasteTypes: 'wasteTypes',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RecyclingCenterScalarFieldEnum = (typeof RecyclingCenterScalarFieldEnum)[keyof typeof RecyclingCenterScalarFieldEnum]


  export const RecyclingRecordScalarFieldEnum: {
    id: 'id',
    wasteType: 'wasteType',
    quantity: 'quantity',
    unit: 'unit',
    recyclingCenterId: 'recyclingCenterId',
    collectorId: 'collectorId',
    notes: 'notes',
    deliveredAt: 'deliveredAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RecyclingRecordScalarFieldEnum = (typeof RecyclingRecordScalarFieldEnum)[keyof typeof RecyclingRecordScalarFieldEnum]


  export const ComplaintScalarFieldEnum: {
    id: 'id',
    type: 'type',
    location: 'location',
    description: 'description',
    imageUrl: 'imageUrl',
    status: 'status',
    priority: 'priority',
    submitterId: 'submitterId',
    zoneId: 'zoneId',
    assignedToId: 'assignedToId',
    resolution: 'resolution',
    resolvedAt: 'resolvedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ComplaintScalarFieldEnum = (typeof ComplaintScalarFieldEnum)[keyof typeof ComplaintScalarFieldEnum]


  export const ActivityLogScalarFieldEnum: {
    id: 'id',
    action: 'action',
    entityType: 'entityType',
    entityId: 'entityId',
    userId: 'userId',
    details: 'details',
    ipAddress: 'ipAddress',
    createdAt: 'createdAt'
  };

  export type ActivityLogScalarFieldEnum = (typeof ActivityLogScalarFieldEnum)[keyof typeof ActivityLogScalarFieldEnum]


  export const SystemSettingsScalarFieldEnum: {
    id: 'id',
    businessName: 'businessName',
    address: 'address',
    phone: 'phone',
    email: 'email',
    logoUrl: 'logoUrl',
    timezone: 'timezone',
    currency: 'currency',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SystemSettingsScalarFieldEnum = (typeof SystemSettingsScalarFieldEnum)[keyof typeof SystemSettingsScalarFieldEnum]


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


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    address?: StringNullableFilter<"User"> | string | null
    zoneId?: StringNullableFilter<"User"> | string | null
    isActive?: BoolFilter<"User"> | boolean
    avatarUrl?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    zone?: XOR<ZoneNullableRelationFilter, ZoneWhereInput> | null
    schedulesAssigned?: WasteScheduleListRelationFilter
    collections?: CollectionListRelationFilter
    recyclingRecords?: RecyclingRecordListRelationFilter
    complaintsSubmitted?: ComplaintListRelationFilter
    complaintsAssigned?: ComplaintListRelationFilter
    activityLogs?: ActivityLogListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    phone?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    zoneId?: SortOrderInput | SortOrder
    isActive?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    zone?: ZoneOrderByWithRelationInput
    schedulesAssigned?: WasteScheduleOrderByRelationAggregateInput
    collections?: CollectionOrderByRelationAggregateInput
    recyclingRecords?: RecyclingRecordOrderByRelationAggregateInput
    complaintsSubmitted?: ComplaintOrderByRelationAggregateInput
    complaintsAssigned?: ComplaintOrderByRelationAggregateInput
    activityLogs?: ActivityLogOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    address?: StringNullableFilter<"User"> | string | null
    zoneId?: StringNullableFilter<"User"> | string | null
    isActive?: BoolFilter<"User"> | boolean
    avatarUrl?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    zone?: XOR<ZoneNullableRelationFilter, ZoneWhereInput> | null
    schedulesAssigned?: WasteScheduleListRelationFilter
    collections?: CollectionListRelationFilter
    recyclingRecords?: RecyclingRecordListRelationFilter
    complaintsSubmitted?: ComplaintListRelationFilter
    complaintsAssigned?: ComplaintListRelationFilter
    activityLogs?: ActivityLogListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    phone?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    zoneId?: SortOrderInput | SortOrder
    isActive?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    role?: StringWithAggregatesFilter<"User"> | string
    phone?: StringNullableWithAggregatesFilter<"User"> | string | null
    address?: StringNullableWithAggregatesFilter<"User"> | string | null
    zoneId?: StringNullableWithAggregatesFilter<"User"> | string | null
    isActive?: BoolWithAggregatesFilter<"User"> | boolean
    avatarUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type ZoneWhereInput = {
    AND?: ZoneWhereInput | ZoneWhereInput[]
    OR?: ZoneWhereInput[]
    NOT?: ZoneWhereInput | ZoneWhereInput[]
    id?: StringFilter<"Zone"> | string
    name?: StringFilter<"Zone"> | string
    description?: StringNullableFilter<"Zone"> | string | null
    isActive?: BoolFilter<"Zone"> | boolean
    createdAt?: DateTimeFilter<"Zone"> | Date | string
    updatedAt?: DateTimeFilter<"Zone"> | Date | string
    users?: UserListRelationFilter
    collectionPoints?: CollectionPointListRelationFilter
    schedules?: WasteScheduleListRelationFilter
    complaints?: ComplaintListRelationFilter
  }

  export type ZoneOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    users?: UserOrderByRelationAggregateInput
    collectionPoints?: CollectionPointOrderByRelationAggregateInput
    schedules?: WasteScheduleOrderByRelationAggregateInput
    complaints?: ComplaintOrderByRelationAggregateInput
  }

  export type ZoneWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: ZoneWhereInput | ZoneWhereInput[]
    OR?: ZoneWhereInput[]
    NOT?: ZoneWhereInput | ZoneWhereInput[]
    description?: StringNullableFilter<"Zone"> | string | null
    isActive?: BoolFilter<"Zone"> | boolean
    createdAt?: DateTimeFilter<"Zone"> | Date | string
    updatedAt?: DateTimeFilter<"Zone"> | Date | string
    users?: UserListRelationFilter
    collectionPoints?: CollectionPointListRelationFilter
    schedules?: WasteScheduleListRelationFilter
    complaints?: ComplaintListRelationFilter
  }, "id" | "name">

  export type ZoneOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ZoneCountOrderByAggregateInput
    _max?: ZoneMaxOrderByAggregateInput
    _min?: ZoneMinOrderByAggregateInput
  }

  export type ZoneScalarWhereWithAggregatesInput = {
    AND?: ZoneScalarWhereWithAggregatesInput | ZoneScalarWhereWithAggregatesInput[]
    OR?: ZoneScalarWhereWithAggregatesInput[]
    NOT?: ZoneScalarWhereWithAggregatesInput | ZoneScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Zone"> | string
    name?: StringWithAggregatesFilter<"Zone"> | string
    description?: StringNullableWithAggregatesFilter<"Zone"> | string | null
    isActive?: BoolWithAggregatesFilter<"Zone"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Zone"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Zone"> | Date | string
  }

  export type CollectionPointWhereInput = {
    AND?: CollectionPointWhereInput | CollectionPointWhereInput[]
    OR?: CollectionPointWhereInput[]
    NOT?: CollectionPointWhereInput | CollectionPointWhereInput[]
    id?: StringFilter<"CollectionPoint"> | string
    name?: StringFilter<"CollectionPoint"> | string
    type?: StringFilter<"CollectionPoint"> | string
    address?: StringFilter<"CollectionPoint"> | string
    latitude?: FloatNullableFilter<"CollectionPoint"> | number | null
    longitude?: FloatNullableFilter<"CollectionPoint"> | number | null
    zoneId?: StringFilter<"CollectionPoint"> | string
    isActive?: BoolFilter<"CollectionPoint"> | boolean
    createdAt?: DateTimeFilter<"CollectionPoint"> | Date | string
    updatedAt?: DateTimeFilter<"CollectionPoint"> | Date | string
    zone?: XOR<ZoneRelationFilter, ZoneWhereInput>
    collections?: CollectionListRelationFilter
  }

  export type CollectionPointOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    address?: SortOrder
    latitude?: SortOrderInput | SortOrder
    longitude?: SortOrderInput | SortOrder
    zoneId?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    zone?: ZoneOrderByWithRelationInput
    collections?: CollectionOrderByRelationAggregateInput
  }

  export type CollectionPointWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CollectionPointWhereInput | CollectionPointWhereInput[]
    OR?: CollectionPointWhereInput[]
    NOT?: CollectionPointWhereInput | CollectionPointWhereInput[]
    name?: StringFilter<"CollectionPoint"> | string
    type?: StringFilter<"CollectionPoint"> | string
    address?: StringFilter<"CollectionPoint"> | string
    latitude?: FloatNullableFilter<"CollectionPoint"> | number | null
    longitude?: FloatNullableFilter<"CollectionPoint"> | number | null
    zoneId?: StringFilter<"CollectionPoint"> | string
    isActive?: BoolFilter<"CollectionPoint"> | boolean
    createdAt?: DateTimeFilter<"CollectionPoint"> | Date | string
    updatedAt?: DateTimeFilter<"CollectionPoint"> | Date | string
    zone?: XOR<ZoneRelationFilter, ZoneWhereInput>
    collections?: CollectionListRelationFilter
  }, "id">

  export type CollectionPointOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    address?: SortOrder
    latitude?: SortOrderInput | SortOrder
    longitude?: SortOrderInput | SortOrder
    zoneId?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CollectionPointCountOrderByAggregateInput
    _avg?: CollectionPointAvgOrderByAggregateInput
    _max?: CollectionPointMaxOrderByAggregateInput
    _min?: CollectionPointMinOrderByAggregateInput
    _sum?: CollectionPointSumOrderByAggregateInput
  }

  export type CollectionPointScalarWhereWithAggregatesInput = {
    AND?: CollectionPointScalarWhereWithAggregatesInput | CollectionPointScalarWhereWithAggregatesInput[]
    OR?: CollectionPointScalarWhereWithAggregatesInput[]
    NOT?: CollectionPointScalarWhereWithAggregatesInput | CollectionPointScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CollectionPoint"> | string
    name?: StringWithAggregatesFilter<"CollectionPoint"> | string
    type?: StringWithAggregatesFilter<"CollectionPoint"> | string
    address?: StringWithAggregatesFilter<"CollectionPoint"> | string
    latitude?: FloatNullableWithAggregatesFilter<"CollectionPoint"> | number | null
    longitude?: FloatNullableWithAggregatesFilter<"CollectionPoint"> | number | null
    zoneId?: StringWithAggregatesFilter<"CollectionPoint"> | string
    isActive?: BoolWithAggregatesFilter<"CollectionPoint"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"CollectionPoint"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"CollectionPoint"> | Date | string
  }

  export type WasteScheduleWhereInput = {
    AND?: WasteScheduleWhereInput | WasteScheduleWhereInput[]
    OR?: WasteScheduleWhereInput[]
    NOT?: WasteScheduleWhereInput | WasteScheduleWhereInput[]
    id?: StringFilter<"WasteSchedule"> | string
    date?: DateTimeFilter<"WasteSchedule"> | Date | string
    wasteType?: StringFilter<"WasteSchedule"> | string
    status?: StringFilter<"WasteSchedule"> | string
    zoneId?: StringFilter<"WasteSchedule"> | string
    collectorId?: StringNullableFilter<"WasteSchedule"> | string | null
    notes?: StringNullableFilter<"WasteSchedule"> | string | null
    createdAt?: DateTimeFilter<"WasteSchedule"> | Date | string
    updatedAt?: DateTimeFilter<"WasteSchedule"> | Date | string
    zone?: XOR<ZoneRelationFilter, ZoneWhereInput>
    collector?: XOR<UserNullableRelationFilter, UserWhereInput> | null
    collections?: CollectionListRelationFilter
  }

  export type WasteScheduleOrderByWithRelationInput = {
    id?: SortOrder
    date?: SortOrder
    wasteType?: SortOrder
    status?: SortOrder
    zoneId?: SortOrder
    collectorId?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    zone?: ZoneOrderByWithRelationInput
    collector?: UserOrderByWithRelationInput
    collections?: CollectionOrderByRelationAggregateInput
  }

  export type WasteScheduleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WasteScheduleWhereInput | WasteScheduleWhereInput[]
    OR?: WasteScheduleWhereInput[]
    NOT?: WasteScheduleWhereInput | WasteScheduleWhereInput[]
    date?: DateTimeFilter<"WasteSchedule"> | Date | string
    wasteType?: StringFilter<"WasteSchedule"> | string
    status?: StringFilter<"WasteSchedule"> | string
    zoneId?: StringFilter<"WasteSchedule"> | string
    collectorId?: StringNullableFilter<"WasteSchedule"> | string | null
    notes?: StringNullableFilter<"WasteSchedule"> | string | null
    createdAt?: DateTimeFilter<"WasteSchedule"> | Date | string
    updatedAt?: DateTimeFilter<"WasteSchedule"> | Date | string
    zone?: XOR<ZoneRelationFilter, ZoneWhereInput>
    collector?: XOR<UserNullableRelationFilter, UserWhereInput> | null
    collections?: CollectionListRelationFilter
  }, "id">

  export type WasteScheduleOrderByWithAggregationInput = {
    id?: SortOrder
    date?: SortOrder
    wasteType?: SortOrder
    status?: SortOrder
    zoneId?: SortOrder
    collectorId?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WasteScheduleCountOrderByAggregateInput
    _max?: WasteScheduleMaxOrderByAggregateInput
    _min?: WasteScheduleMinOrderByAggregateInput
  }

  export type WasteScheduleScalarWhereWithAggregatesInput = {
    AND?: WasteScheduleScalarWhereWithAggregatesInput | WasteScheduleScalarWhereWithAggregatesInput[]
    OR?: WasteScheduleScalarWhereWithAggregatesInput[]
    NOT?: WasteScheduleScalarWhereWithAggregatesInput | WasteScheduleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WasteSchedule"> | string
    date?: DateTimeWithAggregatesFilter<"WasteSchedule"> | Date | string
    wasteType?: StringWithAggregatesFilter<"WasteSchedule"> | string
    status?: StringWithAggregatesFilter<"WasteSchedule"> | string
    zoneId?: StringWithAggregatesFilter<"WasteSchedule"> | string
    collectorId?: StringNullableWithAggregatesFilter<"WasteSchedule"> | string | null
    notes?: StringNullableWithAggregatesFilter<"WasteSchedule"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WasteSchedule"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WasteSchedule"> | Date | string
  }

  export type CollectionWhereInput = {
    AND?: CollectionWhereInput | CollectionWhereInput[]
    OR?: CollectionWhereInput[]
    NOT?: CollectionWhereInput | CollectionWhereInput[]
    id?: StringFilter<"Collection"> | string
    scheduleId?: StringNullableFilter<"Collection"> | string | null
    collectionPointId?: StringFilter<"Collection"> | string
    collectorId?: StringFilter<"Collection"> | string
    status?: StringFilter<"Collection"> | string
    wasteType?: StringFilter<"Collection"> | string
    quantity?: FloatNullableFilter<"Collection"> | number | null
    unit?: StringFilter<"Collection"> | string
    remarks?: StringNullableFilter<"Collection"> | string | null
    collectedAt?: DateTimeNullableFilter<"Collection"> | Date | string | null
    createdAt?: DateTimeFilter<"Collection"> | Date | string
    updatedAt?: DateTimeFilter<"Collection"> | Date | string
    schedule?: XOR<WasteScheduleNullableRelationFilter, WasteScheduleWhereInput> | null
    collectionPoint?: XOR<CollectionPointRelationFilter, CollectionPointWhereInput>
    collector?: XOR<UserRelationFilter, UserWhereInput>
  }

  export type CollectionOrderByWithRelationInput = {
    id?: SortOrder
    scheduleId?: SortOrderInput | SortOrder
    collectionPointId?: SortOrder
    collectorId?: SortOrder
    status?: SortOrder
    wasteType?: SortOrder
    quantity?: SortOrderInput | SortOrder
    unit?: SortOrder
    remarks?: SortOrderInput | SortOrder
    collectedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    schedule?: WasteScheduleOrderByWithRelationInput
    collectionPoint?: CollectionPointOrderByWithRelationInput
    collector?: UserOrderByWithRelationInput
  }

  export type CollectionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    scheduleId_collectionPointId?: CollectionScheduleIdCollectionPointIdCompoundUniqueInput
    AND?: CollectionWhereInput | CollectionWhereInput[]
    OR?: CollectionWhereInput[]
    NOT?: CollectionWhereInput | CollectionWhereInput[]
    scheduleId?: StringNullableFilter<"Collection"> | string | null
    collectionPointId?: StringFilter<"Collection"> | string
    collectorId?: StringFilter<"Collection"> | string
    status?: StringFilter<"Collection"> | string
    wasteType?: StringFilter<"Collection"> | string
    quantity?: FloatNullableFilter<"Collection"> | number | null
    unit?: StringFilter<"Collection"> | string
    remarks?: StringNullableFilter<"Collection"> | string | null
    collectedAt?: DateTimeNullableFilter<"Collection"> | Date | string | null
    createdAt?: DateTimeFilter<"Collection"> | Date | string
    updatedAt?: DateTimeFilter<"Collection"> | Date | string
    schedule?: XOR<WasteScheduleNullableRelationFilter, WasteScheduleWhereInput> | null
    collectionPoint?: XOR<CollectionPointRelationFilter, CollectionPointWhereInput>
    collector?: XOR<UserRelationFilter, UserWhereInput>
  }, "id" | "scheduleId_collectionPointId">

  export type CollectionOrderByWithAggregationInput = {
    id?: SortOrder
    scheduleId?: SortOrderInput | SortOrder
    collectionPointId?: SortOrder
    collectorId?: SortOrder
    status?: SortOrder
    wasteType?: SortOrder
    quantity?: SortOrderInput | SortOrder
    unit?: SortOrder
    remarks?: SortOrderInput | SortOrder
    collectedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CollectionCountOrderByAggregateInput
    _avg?: CollectionAvgOrderByAggregateInput
    _max?: CollectionMaxOrderByAggregateInput
    _min?: CollectionMinOrderByAggregateInput
    _sum?: CollectionSumOrderByAggregateInput
  }

  export type CollectionScalarWhereWithAggregatesInput = {
    AND?: CollectionScalarWhereWithAggregatesInput | CollectionScalarWhereWithAggregatesInput[]
    OR?: CollectionScalarWhereWithAggregatesInput[]
    NOT?: CollectionScalarWhereWithAggregatesInput | CollectionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Collection"> | string
    scheduleId?: StringNullableWithAggregatesFilter<"Collection"> | string | null
    collectionPointId?: StringWithAggregatesFilter<"Collection"> | string
    collectorId?: StringWithAggregatesFilter<"Collection"> | string
    status?: StringWithAggregatesFilter<"Collection"> | string
    wasteType?: StringWithAggregatesFilter<"Collection"> | string
    quantity?: FloatNullableWithAggregatesFilter<"Collection"> | number | null
    unit?: StringWithAggregatesFilter<"Collection"> | string
    remarks?: StringNullableWithAggregatesFilter<"Collection"> | string | null
    collectedAt?: DateTimeNullableWithAggregatesFilter<"Collection"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Collection"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Collection"> | Date | string
  }

  export type RecyclingCenterWhereInput = {
    AND?: RecyclingCenterWhereInput | RecyclingCenterWhereInput[]
    OR?: RecyclingCenterWhereInput[]
    NOT?: RecyclingCenterWhereInput | RecyclingCenterWhereInput[]
    id?: StringFilter<"RecyclingCenter"> | string
    name?: StringFilter<"RecyclingCenter"> | string
    address?: StringNullableFilter<"RecyclingCenter"> | string | null
    phone?: StringNullableFilter<"RecyclingCenter"> | string | null
    email?: StringNullableFilter<"RecyclingCenter"> | string | null
    wasteTypes?: StringFilter<"RecyclingCenter"> | string
    isActive?: BoolFilter<"RecyclingCenter"> | boolean
    createdAt?: DateTimeFilter<"RecyclingCenter"> | Date | string
    updatedAt?: DateTimeFilter<"RecyclingCenter"> | Date | string
    recyclingRecords?: RecyclingRecordListRelationFilter
  }

  export type RecyclingCenterOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    address?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    wasteTypes?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    recyclingRecords?: RecyclingRecordOrderByRelationAggregateInput
  }

  export type RecyclingCenterWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: RecyclingCenterWhereInput | RecyclingCenterWhereInput[]
    OR?: RecyclingCenterWhereInput[]
    NOT?: RecyclingCenterWhereInput | RecyclingCenterWhereInput[]
    address?: StringNullableFilter<"RecyclingCenter"> | string | null
    phone?: StringNullableFilter<"RecyclingCenter"> | string | null
    email?: StringNullableFilter<"RecyclingCenter"> | string | null
    wasteTypes?: StringFilter<"RecyclingCenter"> | string
    isActive?: BoolFilter<"RecyclingCenter"> | boolean
    createdAt?: DateTimeFilter<"RecyclingCenter"> | Date | string
    updatedAt?: DateTimeFilter<"RecyclingCenter"> | Date | string
    recyclingRecords?: RecyclingRecordListRelationFilter
  }, "id" | "name">

  export type RecyclingCenterOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    address?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    wasteTypes?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RecyclingCenterCountOrderByAggregateInput
    _max?: RecyclingCenterMaxOrderByAggregateInput
    _min?: RecyclingCenterMinOrderByAggregateInput
  }

  export type RecyclingCenterScalarWhereWithAggregatesInput = {
    AND?: RecyclingCenterScalarWhereWithAggregatesInput | RecyclingCenterScalarWhereWithAggregatesInput[]
    OR?: RecyclingCenterScalarWhereWithAggregatesInput[]
    NOT?: RecyclingCenterScalarWhereWithAggregatesInput | RecyclingCenterScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RecyclingCenter"> | string
    name?: StringWithAggregatesFilter<"RecyclingCenter"> | string
    address?: StringNullableWithAggregatesFilter<"RecyclingCenter"> | string | null
    phone?: StringNullableWithAggregatesFilter<"RecyclingCenter"> | string | null
    email?: StringNullableWithAggregatesFilter<"RecyclingCenter"> | string | null
    wasteTypes?: StringWithAggregatesFilter<"RecyclingCenter"> | string
    isActive?: BoolWithAggregatesFilter<"RecyclingCenter"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"RecyclingCenter"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"RecyclingCenter"> | Date | string
  }

  export type RecyclingRecordWhereInput = {
    AND?: RecyclingRecordWhereInput | RecyclingRecordWhereInput[]
    OR?: RecyclingRecordWhereInput[]
    NOT?: RecyclingRecordWhereInput | RecyclingRecordWhereInput[]
    id?: StringFilter<"RecyclingRecord"> | string
    wasteType?: StringFilter<"RecyclingRecord"> | string
    quantity?: FloatFilter<"RecyclingRecord"> | number
    unit?: StringFilter<"RecyclingRecord"> | string
    recyclingCenterId?: StringFilter<"RecyclingRecord"> | string
    collectorId?: StringFilter<"RecyclingRecord"> | string
    notes?: StringNullableFilter<"RecyclingRecord"> | string | null
    deliveredAt?: DateTimeFilter<"RecyclingRecord"> | Date | string
    createdAt?: DateTimeFilter<"RecyclingRecord"> | Date | string
    updatedAt?: DateTimeFilter<"RecyclingRecord"> | Date | string
    recyclingCenter?: XOR<RecyclingCenterRelationFilter, RecyclingCenterWhereInput>
    collector?: XOR<UserRelationFilter, UserWhereInput>
  }

  export type RecyclingRecordOrderByWithRelationInput = {
    id?: SortOrder
    wasteType?: SortOrder
    quantity?: SortOrder
    unit?: SortOrder
    recyclingCenterId?: SortOrder
    collectorId?: SortOrder
    notes?: SortOrderInput | SortOrder
    deliveredAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    recyclingCenter?: RecyclingCenterOrderByWithRelationInput
    collector?: UserOrderByWithRelationInput
  }

  export type RecyclingRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RecyclingRecordWhereInput | RecyclingRecordWhereInput[]
    OR?: RecyclingRecordWhereInput[]
    NOT?: RecyclingRecordWhereInput | RecyclingRecordWhereInput[]
    wasteType?: StringFilter<"RecyclingRecord"> | string
    quantity?: FloatFilter<"RecyclingRecord"> | number
    unit?: StringFilter<"RecyclingRecord"> | string
    recyclingCenterId?: StringFilter<"RecyclingRecord"> | string
    collectorId?: StringFilter<"RecyclingRecord"> | string
    notes?: StringNullableFilter<"RecyclingRecord"> | string | null
    deliveredAt?: DateTimeFilter<"RecyclingRecord"> | Date | string
    createdAt?: DateTimeFilter<"RecyclingRecord"> | Date | string
    updatedAt?: DateTimeFilter<"RecyclingRecord"> | Date | string
    recyclingCenter?: XOR<RecyclingCenterRelationFilter, RecyclingCenterWhereInput>
    collector?: XOR<UserRelationFilter, UserWhereInput>
  }, "id">

  export type RecyclingRecordOrderByWithAggregationInput = {
    id?: SortOrder
    wasteType?: SortOrder
    quantity?: SortOrder
    unit?: SortOrder
    recyclingCenterId?: SortOrder
    collectorId?: SortOrder
    notes?: SortOrderInput | SortOrder
    deliveredAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RecyclingRecordCountOrderByAggregateInput
    _avg?: RecyclingRecordAvgOrderByAggregateInput
    _max?: RecyclingRecordMaxOrderByAggregateInput
    _min?: RecyclingRecordMinOrderByAggregateInput
    _sum?: RecyclingRecordSumOrderByAggregateInput
  }

  export type RecyclingRecordScalarWhereWithAggregatesInput = {
    AND?: RecyclingRecordScalarWhereWithAggregatesInput | RecyclingRecordScalarWhereWithAggregatesInput[]
    OR?: RecyclingRecordScalarWhereWithAggregatesInput[]
    NOT?: RecyclingRecordScalarWhereWithAggregatesInput | RecyclingRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RecyclingRecord"> | string
    wasteType?: StringWithAggregatesFilter<"RecyclingRecord"> | string
    quantity?: FloatWithAggregatesFilter<"RecyclingRecord"> | number
    unit?: StringWithAggregatesFilter<"RecyclingRecord"> | string
    recyclingCenterId?: StringWithAggregatesFilter<"RecyclingRecord"> | string
    collectorId?: StringWithAggregatesFilter<"RecyclingRecord"> | string
    notes?: StringNullableWithAggregatesFilter<"RecyclingRecord"> | string | null
    deliveredAt?: DateTimeWithAggregatesFilter<"RecyclingRecord"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"RecyclingRecord"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"RecyclingRecord"> | Date | string
  }

  export type ComplaintWhereInput = {
    AND?: ComplaintWhereInput | ComplaintWhereInput[]
    OR?: ComplaintWhereInput[]
    NOT?: ComplaintWhereInput | ComplaintWhereInput[]
    id?: StringFilter<"Complaint"> | string
    type?: StringFilter<"Complaint"> | string
    location?: StringFilter<"Complaint"> | string
    description?: StringFilter<"Complaint"> | string
    imageUrl?: StringNullableFilter<"Complaint"> | string | null
    status?: StringFilter<"Complaint"> | string
    priority?: StringFilter<"Complaint"> | string
    submitterId?: StringFilter<"Complaint"> | string
    zoneId?: StringNullableFilter<"Complaint"> | string | null
    assignedToId?: StringNullableFilter<"Complaint"> | string | null
    resolution?: StringNullableFilter<"Complaint"> | string | null
    resolvedAt?: DateTimeNullableFilter<"Complaint"> | Date | string | null
    createdAt?: DateTimeFilter<"Complaint"> | Date | string
    updatedAt?: DateTimeFilter<"Complaint"> | Date | string
    submitter?: XOR<UserRelationFilter, UserWhereInput>
    zone?: XOR<ZoneNullableRelationFilter, ZoneWhereInput> | null
    assignedTo?: XOR<UserNullableRelationFilter, UserWhereInput> | null
  }

  export type ComplaintOrderByWithRelationInput = {
    id?: SortOrder
    type?: SortOrder
    location?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    status?: SortOrder
    priority?: SortOrder
    submitterId?: SortOrder
    zoneId?: SortOrderInput | SortOrder
    assignedToId?: SortOrderInput | SortOrder
    resolution?: SortOrderInput | SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    submitter?: UserOrderByWithRelationInput
    zone?: ZoneOrderByWithRelationInput
    assignedTo?: UserOrderByWithRelationInput
  }

  export type ComplaintWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ComplaintWhereInput | ComplaintWhereInput[]
    OR?: ComplaintWhereInput[]
    NOT?: ComplaintWhereInput | ComplaintWhereInput[]
    type?: StringFilter<"Complaint"> | string
    location?: StringFilter<"Complaint"> | string
    description?: StringFilter<"Complaint"> | string
    imageUrl?: StringNullableFilter<"Complaint"> | string | null
    status?: StringFilter<"Complaint"> | string
    priority?: StringFilter<"Complaint"> | string
    submitterId?: StringFilter<"Complaint"> | string
    zoneId?: StringNullableFilter<"Complaint"> | string | null
    assignedToId?: StringNullableFilter<"Complaint"> | string | null
    resolution?: StringNullableFilter<"Complaint"> | string | null
    resolvedAt?: DateTimeNullableFilter<"Complaint"> | Date | string | null
    createdAt?: DateTimeFilter<"Complaint"> | Date | string
    updatedAt?: DateTimeFilter<"Complaint"> | Date | string
    submitter?: XOR<UserRelationFilter, UserWhereInput>
    zone?: XOR<ZoneNullableRelationFilter, ZoneWhereInput> | null
    assignedTo?: XOR<UserNullableRelationFilter, UserWhereInput> | null
  }, "id">

  export type ComplaintOrderByWithAggregationInput = {
    id?: SortOrder
    type?: SortOrder
    location?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    status?: SortOrder
    priority?: SortOrder
    submitterId?: SortOrder
    zoneId?: SortOrderInput | SortOrder
    assignedToId?: SortOrderInput | SortOrder
    resolution?: SortOrderInput | SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ComplaintCountOrderByAggregateInput
    _max?: ComplaintMaxOrderByAggregateInput
    _min?: ComplaintMinOrderByAggregateInput
  }

  export type ComplaintScalarWhereWithAggregatesInput = {
    AND?: ComplaintScalarWhereWithAggregatesInput | ComplaintScalarWhereWithAggregatesInput[]
    OR?: ComplaintScalarWhereWithAggregatesInput[]
    NOT?: ComplaintScalarWhereWithAggregatesInput | ComplaintScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Complaint"> | string
    type?: StringWithAggregatesFilter<"Complaint"> | string
    location?: StringWithAggregatesFilter<"Complaint"> | string
    description?: StringWithAggregatesFilter<"Complaint"> | string
    imageUrl?: StringNullableWithAggregatesFilter<"Complaint"> | string | null
    status?: StringWithAggregatesFilter<"Complaint"> | string
    priority?: StringWithAggregatesFilter<"Complaint"> | string
    submitterId?: StringWithAggregatesFilter<"Complaint"> | string
    zoneId?: StringNullableWithAggregatesFilter<"Complaint"> | string | null
    assignedToId?: StringNullableWithAggregatesFilter<"Complaint"> | string | null
    resolution?: StringNullableWithAggregatesFilter<"Complaint"> | string | null
    resolvedAt?: DateTimeNullableWithAggregatesFilter<"Complaint"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Complaint"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Complaint"> | Date | string
  }

  export type ActivityLogWhereInput = {
    AND?: ActivityLogWhereInput | ActivityLogWhereInput[]
    OR?: ActivityLogWhereInput[]
    NOT?: ActivityLogWhereInput | ActivityLogWhereInput[]
    id?: StringFilter<"ActivityLog"> | string
    action?: StringFilter<"ActivityLog"> | string
    entityType?: StringFilter<"ActivityLog"> | string
    entityId?: StringNullableFilter<"ActivityLog"> | string | null
    userId?: StringFilter<"ActivityLog"> | string
    details?: StringNullableFilter<"ActivityLog"> | string | null
    ipAddress?: StringNullableFilter<"ActivityLog"> | string | null
    createdAt?: DateTimeFilter<"ActivityLog"> | Date | string
    user?: XOR<UserRelationFilter, UserWhereInput>
  }

  export type ActivityLogOrderByWithRelationInput = {
    id?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrderInput | SortOrder
    userId?: SortOrder
    details?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type ActivityLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ActivityLogWhereInput | ActivityLogWhereInput[]
    OR?: ActivityLogWhereInput[]
    NOT?: ActivityLogWhereInput | ActivityLogWhereInput[]
    action?: StringFilter<"ActivityLog"> | string
    entityType?: StringFilter<"ActivityLog"> | string
    entityId?: StringNullableFilter<"ActivityLog"> | string | null
    userId?: StringFilter<"ActivityLog"> | string
    details?: StringNullableFilter<"ActivityLog"> | string | null
    ipAddress?: StringNullableFilter<"ActivityLog"> | string | null
    createdAt?: DateTimeFilter<"ActivityLog"> | Date | string
    user?: XOR<UserRelationFilter, UserWhereInput>
  }, "id">

  export type ActivityLogOrderByWithAggregationInput = {
    id?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrderInput | SortOrder
    userId?: SortOrder
    details?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ActivityLogCountOrderByAggregateInput
    _max?: ActivityLogMaxOrderByAggregateInput
    _min?: ActivityLogMinOrderByAggregateInput
  }

  export type ActivityLogScalarWhereWithAggregatesInput = {
    AND?: ActivityLogScalarWhereWithAggregatesInput | ActivityLogScalarWhereWithAggregatesInput[]
    OR?: ActivityLogScalarWhereWithAggregatesInput[]
    NOT?: ActivityLogScalarWhereWithAggregatesInput | ActivityLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ActivityLog"> | string
    action?: StringWithAggregatesFilter<"ActivityLog"> | string
    entityType?: StringWithAggregatesFilter<"ActivityLog"> | string
    entityId?: StringNullableWithAggregatesFilter<"ActivityLog"> | string | null
    userId?: StringWithAggregatesFilter<"ActivityLog"> | string
    details?: StringNullableWithAggregatesFilter<"ActivityLog"> | string | null
    ipAddress?: StringNullableWithAggregatesFilter<"ActivityLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ActivityLog"> | Date | string
  }

  export type SystemSettingsWhereInput = {
    AND?: SystemSettingsWhereInput | SystemSettingsWhereInput[]
    OR?: SystemSettingsWhereInput[]
    NOT?: SystemSettingsWhereInput | SystemSettingsWhereInput[]
    id?: StringFilter<"SystemSettings"> | string
    businessName?: StringFilter<"SystemSettings"> | string
    address?: StringNullableFilter<"SystemSettings"> | string | null
    phone?: StringNullableFilter<"SystemSettings"> | string | null
    email?: StringNullableFilter<"SystemSettings"> | string | null
    logoUrl?: StringNullableFilter<"SystemSettings"> | string | null
    timezone?: StringFilter<"SystemSettings"> | string
    currency?: StringFilter<"SystemSettings"> | string
    createdAt?: DateTimeFilter<"SystemSettings"> | Date | string
    updatedAt?: DateTimeFilter<"SystemSettings"> | Date | string
  }

  export type SystemSettingsOrderByWithRelationInput = {
    id?: SortOrder
    businessName?: SortOrder
    address?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    logoUrl?: SortOrderInput | SortOrder
    timezone?: SortOrder
    currency?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SystemSettingsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SystemSettingsWhereInput | SystemSettingsWhereInput[]
    OR?: SystemSettingsWhereInput[]
    NOT?: SystemSettingsWhereInput | SystemSettingsWhereInput[]
    businessName?: StringFilter<"SystemSettings"> | string
    address?: StringNullableFilter<"SystemSettings"> | string | null
    phone?: StringNullableFilter<"SystemSettings"> | string | null
    email?: StringNullableFilter<"SystemSettings"> | string | null
    logoUrl?: StringNullableFilter<"SystemSettings"> | string | null
    timezone?: StringFilter<"SystemSettings"> | string
    currency?: StringFilter<"SystemSettings"> | string
    createdAt?: DateTimeFilter<"SystemSettings"> | Date | string
    updatedAt?: DateTimeFilter<"SystemSettings"> | Date | string
  }, "id">

  export type SystemSettingsOrderByWithAggregationInput = {
    id?: SortOrder
    businessName?: SortOrder
    address?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    logoUrl?: SortOrderInput | SortOrder
    timezone?: SortOrder
    currency?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SystemSettingsCountOrderByAggregateInput
    _max?: SystemSettingsMaxOrderByAggregateInput
    _min?: SystemSettingsMinOrderByAggregateInput
  }

  export type SystemSettingsScalarWhereWithAggregatesInput = {
    AND?: SystemSettingsScalarWhereWithAggregatesInput | SystemSettingsScalarWhereWithAggregatesInput[]
    OR?: SystemSettingsScalarWhereWithAggregatesInput[]
    NOT?: SystemSettingsScalarWhereWithAggregatesInput | SystemSettingsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SystemSettings"> | string
    businessName?: StringWithAggregatesFilter<"SystemSettings"> | string
    address?: StringNullableWithAggregatesFilter<"SystemSettings"> | string | null
    phone?: StringNullableWithAggregatesFilter<"SystemSettings"> | string | null
    email?: StringNullableWithAggregatesFilter<"SystemSettings"> | string | null
    logoUrl?: StringNullableWithAggregatesFilter<"SystemSettings"> | string | null
    timezone?: StringWithAggregatesFilter<"SystemSettings"> | string
    currency?: StringWithAggregatesFilter<"SystemSettings"> | string
    createdAt?: DateTimeWithAggregatesFilter<"SystemSettings"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SystemSettings"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone?: ZoneCreateNestedOneWithoutUsersInput
    schedulesAssigned?: WasteScheduleCreateNestedManyWithoutCollectorInput
    collections?: CollectionCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    zoneId?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedulesAssigned?: WasteScheduleUncheckedCreateNestedManyWithoutCollectorInput
    collections?: CollectionUncheckedCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordUncheckedCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintUncheckedCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintUncheckedCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneWithoutUsersNestedInput
    schedulesAssigned?: WasteScheduleUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedulesAssigned?: WasteScheduleUncheckedUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUncheckedUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUncheckedUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUncheckedUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUncheckedUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    zoneId?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneCreateInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserCreateNestedManyWithoutZoneInput
    collectionPoints?: CollectionPointCreateNestedManyWithoutZoneInput
    schedules?: WasteScheduleCreateNestedManyWithoutZoneInput
    complaints?: ComplaintCreateNestedManyWithoutZoneInput
  }

  export type ZoneUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserUncheckedCreateNestedManyWithoutZoneInput
    collectionPoints?: CollectionPointUncheckedCreateNestedManyWithoutZoneInput
    schedules?: WasteScheduleUncheckedCreateNestedManyWithoutZoneInput
    complaints?: ComplaintUncheckedCreateNestedManyWithoutZoneInput
  }

  export type ZoneUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUpdateManyWithoutZoneNestedInput
    collectionPoints?: CollectionPointUpdateManyWithoutZoneNestedInput
    schedules?: WasteScheduleUpdateManyWithoutZoneNestedInput
    complaints?: ComplaintUpdateManyWithoutZoneNestedInput
  }

  export type ZoneUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUncheckedUpdateManyWithoutZoneNestedInput
    collectionPoints?: CollectionPointUncheckedUpdateManyWithoutZoneNestedInput
    schedules?: WasteScheduleUncheckedUpdateManyWithoutZoneNestedInput
    complaints?: ComplaintUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type ZoneCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ZoneUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionPointCreateInput = {
    id?: string
    name: string
    type?: string
    address: string
    latitude?: number | null
    longitude?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    zone: ZoneCreateNestedOneWithoutCollectionPointsInput
    collections?: CollectionCreateNestedManyWithoutCollectionPointInput
  }

  export type CollectionPointUncheckedCreateInput = {
    id?: string
    name: string
    type?: string
    address: string
    latitude?: number | null
    longitude?: number | null
    zoneId: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    collections?: CollectionUncheckedCreateNestedManyWithoutCollectionPointInput
  }

  export type CollectionPointUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneRequiredWithoutCollectionPointsNestedInput
    collections?: CollectionUpdateManyWithoutCollectionPointNestedInput
  }

  export type CollectionPointUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    zoneId?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collections?: CollectionUncheckedUpdateManyWithoutCollectionPointNestedInput
  }

  export type CollectionPointCreateManyInput = {
    id?: string
    name: string
    type?: string
    address: string
    latitude?: number | null
    longitude?: number | null
    zoneId: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionPointUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionPointUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    zoneId?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WasteScheduleCreateInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone: ZoneCreateNestedOneWithoutSchedulesInput
    collector?: UserCreateNestedOneWithoutSchedulesAssignedInput
    collections?: CollectionCreateNestedManyWithoutScheduleInput
  }

  export type WasteScheduleUncheckedCreateInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    zoneId: string
    collectorId?: string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    collections?: CollectionUncheckedCreateNestedManyWithoutScheduleInput
  }

  export type WasteScheduleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneRequiredWithoutSchedulesNestedInput
    collector?: UserUpdateOneWithoutSchedulesAssignedNestedInput
    collections?: CollectionUpdateManyWithoutScheduleNestedInput
  }

  export type WasteScheduleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    collectorId?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collections?: CollectionUncheckedUpdateManyWithoutScheduleNestedInput
  }

  export type WasteScheduleCreateManyInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    zoneId: string
    collectorId?: string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WasteScheduleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WasteScheduleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    collectorId?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionCreateInput = {
    id?: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedule?: WasteScheduleCreateNestedOneWithoutCollectionsInput
    collectionPoint: CollectionPointCreateNestedOneWithoutCollectionsInput
    collector: UserCreateNestedOneWithoutCollectionsInput
  }

  export type CollectionUncheckedCreateInput = {
    id?: string
    scheduleId?: string | null
    collectionPointId: string
    collectorId: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule?: WasteScheduleUpdateOneWithoutCollectionsNestedInput
    collectionPoint?: CollectionPointUpdateOneRequiredWithoutCollectionsNestedInput
    collector?: UserUpdateOneRequiredWithoutCollectionsNestedInput
  }

  export type CollectionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scheduleId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionPointId?: StringFieldUpdateOperationsInput | string
    collectorId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionCreateManyInput = {
    id?: string
    scheduleId?: string | null
    collectionPointId: string
    collectorId: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    scheduleId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionPointId?: StringFieldUpdateOperationsInput | string
    collectorId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecyclingCenterCreateInput = {
    id?: string
    name: string
    address?: string | null
    phone?: string | null
    email?: string | null
    wasteTypes: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    recyclingRecords?: RecyclingRecordCreateNestedManyWithoutRecyclingCenterInput
  }

  export type RecyclingCenterUncheckedCreateInput = {
    id?: string
    name: string
    address?: string | null
    phone?: string | null
    email?: string | null
    wasteTypes: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    recyclingRecords?: RecyclingRecordUncheckedCreateNestedManyWithoutRecyclingCenterInput
  }

  export type RecyclingCenterUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    wasteTypes?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recyclingRecords?: RecyclingRecordUpdateManyWithoutRecyclingCenterNestedInput
  }

  export type RecyclingCenterUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    wasteTypes?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recyclingRecords?: RecyclingRecordUncheckedUpdateManyWithoutRecyclingCenterNestedInput
  }

  export type RecyclingCenterCreateManyInput = {
    id?: string
    name: string
    address?: string | null
    phone?: string | null
    email?: string | null
    wasteTypes: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RecyclingCenterUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    wasteTypes?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecyclingCenterUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    wasteTypes?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecyclingRecordCreateInput = {
    id?: string
    wasteType: string
    quantity: number
    unit?: string
    notes?: string | null
    deliveredAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    recyclingCenter: RecyclingCenterCreateNestedOneWithoutRecyclingRecordsInput
    collector: UserCreateNestedOneWithoutRecyclingRecordsInput
  }

  export type RecyclingRecordUncheckedCreateInput = {
    id?: string
    wasteType: string
    quantity: number
    unit?: string
    recyclingCenterId: string
    collectorId: string
    notes?: string | null
    deliveredAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RecyclingRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recyclingCenter?: RecyclingCenterUpdateOneRequiredWithoutRecyclingRecordsNestedInput
    collector?: UserUpdateOneRequiredWithoutRecyclingRecordsNestedInput
  }

  export type RecyclingRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    recyclingCenterId?: StringFieldUpdateOperationsInput | string
    collectorId?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecyclingRecordCreateManyInput = {
    id?: string
    wasteType: string
    quantity: number
    unit?: string
    recyclingCenterId: string
    collectorId: string
    notes?: string | null
    deliveredAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RecyclingRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecyclingRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    recyclingCenterId?: StringFieldUpdateOperationsInput | string
    collectorId?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ComplaintCreateInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    submitter: UserCreateNestedOneWithoutComplaintsSubmittedInput
    zone?: ZoneCreateNestedOneWithoutComplaintsInput
    assignedTo?: UserCreateNestedOneWithoutComplaintsAssignedInput
  }

  export type ComplaintUncheckedCreateInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    submitterId: string
    zoneId?: string | null
    assignedToId?: string | null
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ComplaintUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submitter?: UserUpdateOneRequiredWithoutComplaintsSubmittedNestedInput
    zone?: ZoneUpdateOneWithoutComplaintsNestedInput
    assignedTo?: UserUpdateOneWithoutComplaintsAssignedNestedInput
  }

  export type ComplaintUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    submitterId?: StringFieldUpdateOperationsInput | string
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ComplaintCreateManyInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    submitterId: string
    zoneId?: string | null
    assignedToId?: string | null
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ComplaintUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ComplaintUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    submitterId?: StringFieldUpdateOperationsInput | string
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogCreateInput = {
    id?: string
    action: string
    entityType: string
    entityId?: string | null
    details?: string | null
    ipAddress?: string | null
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutActivityLogsInput
  }

  export type ActivityLogUncheckedCreateInput = {
    id?: string
    action: string
    entityType: string
    entityId?: string | null
    userId: string
    details?: string | null
    ipAddress?: string | null
    createdAt?: Date | string
  }

  export type ActivityLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutActivityLogsNestedInput
  }

  export type ActivityLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: StringFieldUpdateOperationsInput | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogCreateManyInput = {
    id?: string
    action: string
    entityType: string
    entityId?: string | null
    userId: string
    details?: string | null
    ipAddress?: string | null
    createdAt?: Date | string
  }

  export type ActivityLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: StringFieldUpdateOperationsInput | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemSettingsCreateInput = {
    id?: string
    businessName?: string
    address?: string | null
    phone?: string | null
    email?: string | null
    logoUrl?: string | null
    timezone?: string
    currency?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SystemSettingsUncheckedCreateInput = {
    id?: string
    businessName?: string
    address?: string | null
    phone?: string | null
    email?: string | null
    logoUrl?: string | null
    timezone?: string
    currency?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SystemSettingsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemSettingsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemSettingsCreateManyInput = {
    id?: string
    businessName?: string
    address?: string | null
    phone?: string | null
    email?: string | null
    logoUrl?: string | null
    timezone?: string
    currency?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SystemSettingsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemSettingsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessName?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    timezone?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type ZoneNullableRelationFilter = {
    is?: ZoneWhereInput | null
    isNot?: ZoneWhereInput | null
  }

  export type WasteScheduleListRelationFilter = {
    every?: WasteScheduleWhereInput
    some?: WasteScheduleWhereInput
    none?: WasteScheduleWhereInput
  }

  export type CollectionListRelationFilter = {
    every?: CollectionWhereInput
    some?: CollectionWhereInput
    none?: CollectionWhereInput
  }

  export type RecyclingRecordListRelationFilter = {
    every?: RecyclingRecordWhereInput
    some?: RecyclingRecordWhereInput
    none?: RecyclingRecordWhereInput
  }

  export type ComplaintListRelationFilter = {
    every?: ComplaintWhereInput
    some?: ComplaintWhereInput
    none?: ComplaintWhereInput
  }

  export type ActivityLogListRelationFilter = {
    every?: ActivityLogWhereInput
    some?: ActivityLogWhereInput
    none?: ActivityLogWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type WasteScheduleOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CollectionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RecyclingRecordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ComplaintOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ActivityLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    zoneId?: SortOrder
    isActive?: SortOrder
    avatarUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    zoneId?: SortOrder
    isActive?: SortOrder
    avatarUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    zoneId?: SortOrder
    isActive?: SortOrder
    avatarUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type CollectionPointListRelationFilter = {
    every?: CollectionPointWhereInput
    some?: CollectionPointWhereInput
    none?: CollectionPointWhereInput
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CollectionPointOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ZoneCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type ZoneRelationFilter = {
    is?: ZoneWhereInput
    isNot?: ZoneWhereInput
  }

  export type CollectionPointCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    address?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    zoneId?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CollectionPointAvgOrderByAggregateInput = {
    latitude?: SortOrder
    longitude?: SortOrder
  }

  export type CollectionPointMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    address?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    zoneId?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CollectionPointMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    address?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    zoneId?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CollectionPointSumOrderByAggregateInput = {
    latitude?: SortOrder
    longitude?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type UserNullableRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type WasteScheduleCountOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    wasteType?: SortOrder
    status?: SortOrder
    zoneId?: SortOrder
    collectorId?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WasteScheduleMaxOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    wasteType?: SortOrder
    status?: SortOrder
    zoneId?: SortOrder
    collectorId?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WasteScheduleMinOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    wasteType?: SortOrder
    status?: SortOrder
    zoneId?: SortOrder
    collectorId?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type WasteScheduleNullableRelationFilter = {
    is?: WasteScheduleWhereInput | null
    isNot?: WasteScheduleWhereInput | null
  }

  export type CollectionPointRelationFilter = {
    is?: CollectionPointWhereInput
    isNot?: CollectionPointWhereInput
  }

  export type UserRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type CollectionScheduleIdCollectionPointIdCompoundUniqueInput = {
    scheduleId: string
    collectionPointId: string
  }

  export type CollectionCountOrderByAggregateInput = {
    id?: SortOrder
    scheduleId?: SortOrder
    collectionPointId?: SortOrder
    collectorId?: SortOrder
    status?: SortOrder
    wasteType?: SortOrder
    quantity?: SortOrder
    unit?: SortOrder
    remarks?: SortOrder
    collectedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CollectionAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type CollectionMaxOrderByAggregateInput = {
    id?: SortOrder
    scheduleId?: SortOrder
    collectionPointId?: SortOrder
    collectorId?: SortOrder
    status?: SortOrder
    wasteType?: SortOrder
    quantity?: SortOrder
    unit?: SortOrder
    remarks?: SortOrder
    collectedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CollectionMinOrderByAggregateInput = {
    id?: SortOrder
    scheduleId?: SortOrder
    collectionPointId?: SortOrder
    collectorId?: SortOrder
    status?: SortOrder
    wasteType?: SortOrder
    quantity?: SortOrder
    unit?: SortOrder
    remarks?: SortOrder
    collectedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CollectionSumOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type RecyclingCenterCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    wasteTypes?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RecyclingCenterMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    wasteTypes?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RecyclingCenterMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    wasteTypes?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type RecyclingCenterRelationFilter = {
    is?: RecyclingCenterWhereInput
    isNot?: RecyclingCenterWhereInput
  }

  export type RecyclingRecordCountOrderByAggregateInput = {
    id?: SortOrder
    wasteType?: SortOrder
    quantity?: SortOrder
    unit?: SortOrder
    recyclingCenterId?: SortOrder
    collectorId?: SortOrder
    notes?: SortOrder
    deliveredAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RecyclingRecordAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type RecyclingRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    wasteType?: SortOrder
    quantity?: SortOrder
    unit?: SortOrder
    recyclingCenterId?: SortOrder
    collectorId?: SortOrder
    notes?: SortOrder
    deliveredAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RecyclingRecordMinOrderByAggregateInput = {
    id?: SortOrder
    wasteType?: SortOrder
    quantity?: SortOrder
    unit?: SortOrder
    recyclingCenterId?: SortOrder
    collectorId?: SortOrder
    notes?: SortOrder
    deliveredAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RecyclingRecordSumOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ComplaintCountOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    location?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    submitterId?: SortOrder
    zoneId?: SortOrder
    assignedToId?: SortOrder
    resolution?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ComplaintMaxOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    location?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    submitterId?: SortOrder
    zoneId?: SortOrder
    assignedToId?: SortOrder
    resolution?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ComplaintMinOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    location?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    submitterId?: SortOrder
    zoneId?: SortOrder
    assignedToId?: SortOrder
    resolution?: SortOrder
    resolvedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ActivityLogCountOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    userId?: SortOrder
    details?: SortOrder
    ipAddress?: SortOrder
    createdAt?: SortOrder
  }

  export type ActivityLogMaxOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    userId?: SortOrder
    details?: SortOrder
    ipAddress?: SortOrder
    createdAt?: SortOrder
  }

  export type ActivityLogMinOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    userId?: SortOrder
    details?: SortOrder
    ipAddress?: SortOrder
    createdAt?: SortOrder
  }

  export type SystemSettingsCountOrderByAggregateInput = {
    id?: SortOrder
    businessName?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    logoUrl?: SortOrder
    timezone?: SortOrder
    currency?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SystemSettingsMaxOrderByAggregateInput = {
    id?: SortOrder
    businessName?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    logoUrl?: SortOrder
    timezone?: SortOrder
    currency?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SystemSettingsMinOrderByAggregateInput = {
    id?: SortOrder
    businessName?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    logoUrl?: SortOrder
    timezone?: SortOrder
    currency?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneCreateNestedOneWithoutUsersInput = {
    create?: XOR<ZoneCreateWithoutUsersInput, ZoneUncheckedCreateWithoutUsersInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutUsersInput
    connect?: ZoneWhereUniqueInput
  }

  export type WasteScheduleCreateNestedManyWithoutCollectorInput = {
    create?: XOR<WasteScheduleCreateWithoutCollectorInput, WasteScheduleUncheckedCreateWithoutCollectorInput> | WasteScheduleCreateWithoutCollectorInput[] | WasteScheduleUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: WasteScheduleCreateOrConnectWithoutCollectorInput | WasteScheduleCreateOrConnectWithoutCollectorInput[]
    createMany?: WasteScheduleCreateManyCollectorInputEnvelope
    connect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
  }

  export type CollectionCreateNestedManyWithoutCollectorInput = {
    create?: XOR<CollectionCreateWithoutCollectorInput, CollectionUncheckedCreateWithoutCollectorInput> | CollectionCreateWithoutCollectorInput[] | CollectionUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutCollectorInput | CollectionCreateOrConnectWithoutCollectorInput[]
    createMany?: CollectionCreateManyCollectorInputEnvelope
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
  }

  export type RecyclingRecordCreateNestedManyWithoutCollectorInput = {
    create?: XOR<RecyclingRecordCreateWithoutCollectorInput, RecyclingRecordUncheckedCreateWithoutCollectorInput> | RecyclingRecordCreateWithoutCollectorInput[] | RecyclingRecordUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: RecyclingRecordCreateOrConnectWithoutCollectorInput | RecyclingRecordCreateOrConnectWithoutCollectorInput[]
    createMany?: RecyclingRecordCreateManyCollectorInputEnvelope
    connect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
  }

  export type ComplaintCreateNestedManyWithoutSubmitterInput = {
    create?: XOR<ComplaintCreateWithoutSubmitterInput, ComplaintUncheckedCreateWithoutSubmitterInput> | ComplaintCreateWithoutSubmitterInput[] | ComplaintUncheckedCreateWithoutSubmitterInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutSubmitterInput | ComplaintCreateOrConnectWithoutSubmitterInput[]
    createMany?: ComplaintCreateManySubmitterInputEnvelope
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
  }

  export type ComplaintCreateNestedManyWithoutAssignedToInput = {
    create?: XOR<ComplaintCreateWithoutAssignedToInput, ComplaintUncheckedCreateWithoutAssignedToInput> | ComplaintCreateWithoutAssignedToInput[] | ComplaintUncheckedCreateWithoutAssignedToInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutAssignedToInput | ComplaintCreateOrConnectWithoutAssignedToInput[]
    createMany?: ComplaintCreateManyAssignedToInputEnvelope
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
  }

  export type ActivityLogCreateNestedManyWithoutUserInput = {
    create?: XOR<ActivityLogCreateWithoutUserInput, ActivityLogUncheckedCreateWithoutUserInput> | ActivityLogCreateWithoutUserInput[] | ActivityLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ActivityLogCreateOrConnectWithoutUserInput | ActivityLogCreateOrConnectWithoutUserInput[]
    createMany?: ActivityLogCreateManyUserInputEnvelope
    connect?: ActivityLogWhereUniqueInput | ActivityLogWhereUniqueInput[]
  }

  export type WasteScheduleUncheckedCreateNestedManyWithoutCollectorInput = {
    create?: XOR<WasteScheduleCreateWithoutCollectorInput, WasteScheduleUncheckedCreateWithoutCollectorInput> | WasteScheduleCreateWithoutCollectorInput[] | WasteScheduleUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: WasteScheduleCreateOrConnectWithoutCollectorInput | WasteScheduleCreateOrConnectWithoutCollectorInput[]
    createMany?: WasteScheduleCreateManyCollectorInputEnvelope
    connect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
  }

  export type CollectionUncheckedCreateNestedManyWithoutCollectorInput = {
    create?: XOR<CollectionCreateWithoutCollectorInput, CollectionUncheckedCreateWithoutCollectorInput> | CollectionCreateWithoutCollectorInput[] | CollectionUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutCollectorInput | CollectionCreateOrConnectWithoutCollectorInput[]
    createMany?: CollectionCreateManyCollectorInputEnvelope
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
  }

  export type RecyclingRecordUncheckedCreateNestedManyWithoutCollectorInput = {
    create?: XOR<RecyclingRecordCreateWithoutCollectorInput, RecyclingRecordUncheckedCreateWithoutCollectorInput> | RecyclingRecordCreateWithoutCollectorInput[] | RecyclingRecordUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: RecyclingRecordCreateOrConnectWithoutCollectorInput | RecyclingRecordCreateOrConnectWithoutCollectorInput[]
    createMany?: RecyclingRecordCreateManyCollectorInputEnvelope
    connect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
  }

  export type ComplaintUncheckedCreateNestedManyWithoutSubmitterInput = {
    create?: XOR<ComplaintCreateWithoutSubmitterInput, ComplaintUncheckedCreateWithoutSubmitterInput> | ComplaintCreateWithoutSubmitterInput[] | ComplaintUncheckedCreateWithoutSubmitterInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutSubmitterInput | ComplaintCreateOrConnectWithoutSubmitterInput[]
    createMany?: ComplaintCreateManySubmitterInputEnvelope
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
  }

  export type ComplaintUncheckedCreateNestedManyWithoutAssignedToInput = {
    create?: XOR<ComplaintCreateWithoutAssignedToInput, ComplaintUncheckedCreateWithoutAssignedToInput> | ComplaintCreateWithoutAssignedToInput[] | ComplaintUncheckedCreateWithoutAssignedToInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutAssignedToInput | ComplaintCreateOrConnectWithoutAssignedToInput[]
    createMany?: ComplaintCreateManyAssignedToInputEnvelope
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
  }

  export type ActivityLogUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ActivityLogCreateWithoutUserInput, ActivityLogUncheckedCreateWithoutUserInput> | ActivityLogCreateWithoutUserInput[] | ActivityLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ActivityLogCreateOrConnectWithoutUserInput | ActivityLogCreateOrConnectWithoutUserInput[]
    createMany?: ActivityLogCreateManyUserInputEnvelope
    connect?: ActivityLogWhereUniqueInput | ActivityLogWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ZoneUpdateOneWithoutUsersNestedInput = {
    create?: XOR<ZoneCreateWithoutUsersInput, ZoneUncheckedCreateWithoutUsersInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutUsersInput
    upsert?: ZoneUpsertWithoutUsersInput
    disconnect?: ZoneWhereInput | boolean
    delete?: ZoneWhereInput | boolean
    connect?: ZoneWhereUniqueInput
    update?: XOR<XOR<ZoneUpdateToOneWithWhereWithoutUsersInput, ZoneUpdateWithoutUsersInput>, ZoneUncheckedUpdateWithoutUsersInput>
  }

  export type WasteScheduleUpdateManyWithoutCollectorNestedInput = {
    create?: XOR<WasteScheduleCreateWithoutCollectorInput, WasteScheduleUncheckedCreateWithoutCollectorInput> | WasteScheduleCreateWithoutCollectorInput[] | WasteScheduleUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: WasteScheduleCreateOrConnectWithoutCollectorInput | WasteScheduleCreateOrConnectWithoutCollectorInput[]
    upsert?: WasteScheduleUpsertWithWhereUniqueWithoutCollectorInput | WasteScheduleUpsertWithWhereUniqueWithoutCollectorInput[]
    createMany?: WasteScheduleCreateManyCollectorInputEnvelope
    set?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    disconnect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    delete?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    connect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    update?: WasteScheduleUpdateWithWhereUniqueWithoutCollectorInput | WasteScheduleUpdateWithWhereUniqueWithoutCollectorInput[]
    updateMany?: WasteScheduleUpdateManyWithWhereWithoutCollectorInput | WasteScheduleUpdateManyWithWhereWithoutCollectorInput[]
    deleteMany?: WasteScheduleScalarWhereInput | WasteScheduleScalarWhereInput[]
  }

  export type CollectionUpdateManyWithoutCollectorNestedInput = {
    create?: XOR<CollectionCreateWithoutCollectorInput, CollectionUncheckedCreateWithoutCollectorInput> | CollectionCreateWithoutCollectorInput[] | CollectionUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutCollectorInput | CollectionCreateOrConnectWithoutCollectorInput[]
    upsert?: CollectionUpsertWithWhereUniqueWithoutCollectorInput | CollectionUpsertWithWhereUniqueWithoutCollectorInput[]
    createMany?: CollectionCreateManyCollectorInputEnvelope
    set?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    disconnect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    delete?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    update?: CollectionUpdateWithWhereUniqueWithoutCollectorInput | CollectionUpdateWithWhereUniqueWithoutCollectorInput[]
    updateMany?: CollectionUpdateManyWithWhereWithoutCollectorInput | CollectionUpdateManyWithWhereWithoutCollectorInput[]
    deleteMany?: CollectionScalarWhereInput | CollectionScalarWhereInput[]
  }

  export type RecyclingRecordUpdateManyWithoutCollectorNestedInput = {
    create?: XOR<RecyclingRecordCreateWithoutCollectorInput, RecyclingRecordUncheckedCreateWithoutCollectorInput> | RecyclingRecordCreateWithoutCollectorInput[] | RecyclingRecordUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: RecyclingRecordCreateOrConnectWithoutCollectorInput | RecyclingRecordCreateOrConnectWithoutCollectorInput[]
    upsert?: RecyclingRecordUpsertWithWhereUniqueWithoutCollectorInput | RecyclingRecordUpsertWithWhereUniqueWithoutCollectorInput[]
    createMany?: RecyclingRecordCreateManyCollectorInputEnvelope
    set?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    disconnect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    delete?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    connect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    update?: RecyclingRecordUpdateWithWhereUniqueWithoutCollectorInput | RecyclingRecordUpdateWithWhereUniqueWithoutCollectorInput[]
    updateMany?: RecyclingRecordUpdateManyWithWhereWithoutCollectorInput | RecyclingRecordUpdateManyWithWhereWithoutCollectorInput[]
    deleteMany?: RecyclingRecordScalarWhereInput | RecyclingRecordScalarWhereInput[]
  }

  export type ComplaintUpdateManyWithoutSubmitterNestedInput = {
    create?: XOR<ComplaintCreateWithoutSubmitterInput, ComplaintUncheckedCreateWithoutSubmitterInput> | ComplaintCreateWithoutSubmitterInput[] | ComplaintUncheckedCreateWithoutSubmitterInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutSubmitterInput | ComplaintCreateOrConnectWithoutSubmitterInput[]
    upsert?: ComplaintUpsertWithWhereUniqueWithoutSubmitterInput | ComplaintUpsertWithWhereUniqueWithoutSubmitterInput[]
    createMany?: ComplaintCreateManySubmitterInputEnvelope
    set?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    disconnect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    delete?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    update?: ComplaintUpdateWithWhereUniqueWithoutSubmitterInput | ComplaintUpdateWithWhereUniqueWithoutSubmitterInput[]
    updateMany?: ComplaintUpdateManyWithWhereWithoutSubmitterInput | ComplaintUpdateManyWithWhereWithoutSubmitterInput[]
    deleteMany?: ComplaintScalarWhereInput | ComplaintScalarWhereInput[]
  }

  export type ComplaintUpdateManyWithoutAssignedToNestedInput = {
    create?: XOR<ComplaintCreateWithoutAssignedToInput, ComplaintUncheckedCreateWithoutAssignedToInput> | ComplaintCreateWithoutAssignedToInput[] | ComplaintUncheckedCreateWithoutAssignedToInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutAssignedToInput | ComplaintCreateOrConnectWithoutAssignedToInput[]
    upsert?: ComplaintUpsertWithWhereUniqueWithoutAssignedToInput | ComplaintUpsertWithWhereUniqueWithoutAssignedToInput[]
    createMany?: ComplaintCreateManyAssignedToInputEnvelope
    set?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    disconnect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    delete?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    update?: ComplaintUpdateWithWhereUniqueWithoutAssignedToInput | ComplaintUpdateWithWhereUniqueWithoutAssignedToInput[]
    updateMany?: ComplaintUpdateManyWithWhereWithoutAssignedToInput | ComplaintUpdateManyWithWhereWithoutAssignedToInput[]
    deleteMany?: ComplaintScalarWhereInput | ComplaintScalarWhereInput[]
  }

  export type ActivityLogUpdateManyWithoutUserNestedInput = {
    create?: XOR<ActivityLogCreateWithoutUserInput, ActivityLogUncheckedCreateWithoutUserInput> | ActivityLogCreateWithoutUserInput[] | ActivityLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ActivityLogCreateOrConnectWithoutUserInput | ActivityLogCreateOrConnectWithoutUserInput[]
    upsert?: ActivityLogUpsertWithWhereUniqueWithoutUserInput | ActivityLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ActivityLogCreateManyUserInputEnvelope
    set?: ActivityLogWhereUniqueInput | ActivityLogWhereUniqueInput[]
    disconnect?: ActivityLogWhereUniqueInput | ActivityLogWhereUniqueInput[]
    delete?: ActivityLogWhereUniqueInput | ActivityLogWhereUniqueInput[]
    connect?: ActivityLogWhereUniqueInput | ActivityLogWhereUniqueInput[]
    update?: ActivityLogUpdateWithWhereUniqueWithoutUserInput | ActivityLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ActivityLogUpdateManyWithWhereWithoutUserInput | ActivityLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ActivityLogScalarWhereInput | ActivityLogScalarWhereInput[]
  }

  export type WasteScheduleUncheckedUpdateManyWithoutCollectorNestedInput = {
    create?: XOR<WasteScheduleCreateWithoutCollectorInput, WasteScheduleUncheckedCreateWithoutCollectorInput> | WasteScheduleCreateWithoutCollectorInput[] | WasteScheduleUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: WasteScheduleCreateOrConnectWithoutCollectorInput | WasteScheduleCreateOrConnectWithoutCollectorInput[]
    upsert?: WasteScheduleUpsertWithWhereUniqueWithoutCollectorInput | WasteScheduleUpsertWithWhereUniqueWithoutCollectorInput[]
    createMany?: WasteScheduleCreateManyCollectorInputEnvelope
    set?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    disconnect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    delete?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    connect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    update?: WasteScheduleUpdateWithWhereUniqueWithoutCollectorInput | WasteScheduleUpdateWithWhereUniqueWithoutCollectorInput[]
    updateMany?: WasteScheduleUpdateManyWithWhereWithoutCollectorInput | WasteScheduleUpdateManyWithWhereWithoutCollectorInput[]
    deleteMany?: WasteScheduleScalarWhereInput | WasteScheduleScalarWhereInput[]
  }

  export type CollectionUncheckedUpdateManyWithoutCollectorNestedInput = {
    create?: XOR<CollectionCreateWithoutCollectorInput, CollectionUncheckedCreateWithoutCollectorInput> | CollectionCreateWithoutCollectorInput[] | CollectionUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutCollectorInput | CollectionCreateOrConnectWithoutCollectorInput[]
    upsert?: CollectionUpsertWithWhereUniqueWithoutCollectorInput | CollectionUpsertWithWhereUniqueWithoutCollectorInput[]
    createMany?: CollectionCreateManyCollectorInputEnvelope
    set?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    disconnect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    delete?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    update?: CollectionUpdateWithWhereUniqueWithoutCollectorInput | CollectionUpdateWithWhereUniqueWithoutCollectorInput[]
    updateMany?: CollectionUpdateManyWithWhereWithoutCollectorInput | CollectionUpdateManyWithWhereWithoutCollectorInput[]
    deleteMany?: CollectionScalarWhereInput | CollectionScalarWhereInput[]
  }

  export type RecyclingRecordUncheckedUpdateManyWithoutCollectorNestedInput = {
    create?: XOR<RecyclingRecordCreateWithoutCollectorInput, RecyclingRecordUncheckedCreateWithoutCollectorInput> | RecyclingRecordCreateWithoutCollectorInput[] | RecyclingRecordUncheckedCreateWithoutCollectorInput[]
    connectOrCreate?: RecyclingRecordCreateOrConnectWithoutCollectorInput | RecyclingRecordCreateOrConnectWithoutCollectorInput[]
    upsert?: RecyclingRecordUpsertWithWhereUniqueWithoutCollectorInput | RecyclingRecordUpsertWithWhereUniqueWithoutCollectorInput[]
    createMany?: RecyclingRecordCreateManyCollectorInputEnvelope
    set?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    disconnect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    delete?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    connect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    update?: RecyclingRecordUpdateWithWhereUniqueWithoutCollectorInput | RecyclingRecordUpdateWithWhereUniqueWithoutCollectorInput[]
    updateMany?: RecyclingRecordUpdateManyWithWhereWithoutCollectorInput | RecyclingRecordUpdateManyWithWhereWithoutCollectorInput[]
    deleteMany?: RecyclingRecordScalarWhereInput | RecyclingRecordScalarWhereInput[]
  }

  export type ComplaintUncheckedUpdateManyWithoutSubmitterNestedInput = {
    create?: XOR<ComplaintCreateWithoutSubmitterInput, ComplaintUncheckedCreateWithoutSubmitterInput> | ComplaintCreateWithoutSubmitterInput[] | ComplaintUncheckedCreateWithoutSubmitterInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutSubmitterInput | ComplaintCreateOrConnectWithoutSubmitterInput[]
    upsert?: ComplaintUpsertWithWhereUniqueWithoutSubmitterInput | ComplaintUpsertWithWhereUniqueWithoutSubmitterInput[]
    createMany?: ComplaintCreateManySubmitterInputEnvelope
    set?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    disconnect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    delete?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    update?: ComplaintUpdateWithWhereUniqueWithoutSubmitterInput | ComplaintUpdateWithWhereUniqueWithoutSubmitterInput[]
    updateMany?: ComplaintUpdateManyWithWhereWithoutSubmitterInput | ComplaintUpdateManyWithWhereWithoutSubmitterInput[]
    deleteMany?: ComplaintScalarWhereInput | ComplaintScalarWhereInput[]
  }

  export type ComplaintUncheckedUpdateManyWithoutAssignedToNestedInput = {
    create?: XOR<ComplaintCreateWithoutAssignedToInput, ComplaintUncheckedCreateWithoutAssignedToInput> | ComplaintCreateWithoutAssignedToInput[] | ComplaintUncheckedCreateWithoutAssignedToInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutAssignedToInput | ComplaintCreateOrConnectWithoutAssignedToInput[]
    upsert?: ComplaintUpsertWithWhereUniqueWithoutAssignedToInput | ComplaintUpsertWithWhereUniqueWithoutAssignedToInput[]
    createMany?: ComplaintCreateManyAssignedToInputEnvelope
    set?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    disconnect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    delete?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    update?: ComplaintUpdateWithWhereUniqueWithoutAssignedToInput | ComplaintUpdateWithWhereUniqueWithoutAssignedToInput[]
    updateMany?: ComplaintUpdateManyWithWhereWithoutAssignedToInput | ComplaintUpdateManyWithWhereWithoutAssignedToInput[]
    deleteMany?: ComplaintScalarWhereInput | ComplaintScalarWhereInput[]
  }

  export type ActivityLogUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ActivityLogCreateWithoutUserInput, ActivityLogUncheckedCreateWithoutUserInput> | ActivityLogCreateWithoutUserInput[] | ActivityLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ActivityLogCreateOrConnectWithoutUserInput | ActivityLogCreateOrConnectWithoutUserInput[]
    upsert?: ActivityLogUpsertWithWhereUniqueWithoutUserInput | ActivityLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ActivityLogCreateManyUserInputEnvelope
    set?: ActivityLogWhereUniqueInput | ActivityLogWhereUniqueInput[]
    disconnect?: ActivityLogWhereUniqueInput | ActivityLogWhereUniqueInput[]
    delete?: ActivityLogWhereUniqueInput | ActivityLogWhereUniqueInput[]
    connect?: ActivityLogWhereUniqueInput | ActivityLogWhereUniqueInput[]
    update?: ActivityLogUpdateWithWhereUniqueWithoutUserInput | ActivityLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ActivityLogUpdateManyWithWhereWithoutUserInput | ActivityLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ActivityLogScalarWhereInput | ActivityLogScalarWhereInput[]
  }

  export type UserCreateNestedManyWithoutZoneInput = {
    create?: XOR<UserCreateWithoutZoneInput, UserUncheckedCreateWithoutZoneInput> | UserCreateWithoutZoneInput[] | UserUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: UserCreateOrConnectWithoutZoneInput | UserCreateOrConnectWithoutZoneInput[]
    createMany?: UserCreateManyZoneInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type CollectionPointCreateNestedManyWithoutZoneInput = {
    create?: XOR<CollectionPointCreateWithoutZoneInput, CollectionPointUncheckedCreateWithoutZoneInput> | CollectionPointCreateWithoutZoneInput[] | CollectionPointUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CollectionPointCreateOrConnectWithoutZoneInput | CollectionPointCreateOrConnectWithoutZoneInput[]
    createMany?: CollectionPointCreateManyZoneInputEnvelope
    connect?: CollectionPointWhereUniqueInput | CollectionPointWhereUniqueInput[]
  }

  export type WasteScheduleCreateNestedManyWithoutZoneInput = {
    create?: XOR<WasteScheduleCreateWithoutZoneInput, WasteScheduleUncheckedCreateWithoutZoneInput> | WasteScheduleCreateWithoutZoneInput[] | WasteScheduleUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: WasteScheduleCreateOrConnectWithoutZoneInput | WasteScheduleCreateOrConnectWithoutZoneInput[]
    createMany?: WasteScheduleCreateManyZoneInputEnvelope
    connect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
  }

  export type ComplaintCreateNestedManyWithoutZoneInput = {
    create?: XOR<ComplaintCreateWithoutZoneInput, ComplaintUncheckedCreateWithoutZoneInput> | ComplaintCreateWithoutZoneInput[] | ComplaintUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutZoneInput | ComplaintCreateOrConnectWithoutZoneInput[]
    createMany?: ComplaintCreateManyZoneInputEnvelope
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutZoneInput = {
    create?: XOR<UserCreateWithoutZoneInput, UserUncheckedCreateWithoutZoneInput> | UserCreateWithoutZoneInput[] | UserUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: UserCreateOrConnectWithoutZoneInput | UserCreateOrConnectWithoutZoneInput[]
    createMany?: UserCreateManyZoneInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type CollectionPointUncheckedCreateNestedManyWithoutZoneInput = {
    create?: XOR<CollectionPointCreateWithoutZoneInput, CollectionPointUncheckedCreateWithoutZoneInput> | CollectionPointCreateWithoutZoneInput[] | CollectionPointUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CollectionPointCreateOrConnectWithoutZoneInput | CollectionPointCreateOrConnectWithoutZoneInput[]
    createMany?: CollectionPointCreateManyZoneInputEnvelope
    connect?: CollectionPointWhereUniqueInput | CollectionPointWhereUniqueInput[]
  }

  export type WasteScheduleUncheckedCreateNestedManyWithoutZoneInput = {
    create?: XOR<WasteScheduleCreateWithoutZoneInput, WasteScheduleUncheckedCreateWithoutZoneInput> | WasteScheduleCreateWithoutZoneInput[] | WasteScheduleUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: WasteScheduleCreateOrConnectWithoutZoneInput | WasteScheduleCreateOrConnectWithoutZoneInput[]
    createMany?: WasteScheduleCreateManyZoneInputEnvelope
    connect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
  }

  export type ComplaintUncheckedCreateNestedManyWithoutZoneInput = {
    create?: XOR<ComplaintCreateWithoutZoneInput, ComplaintUncheckedCreateWithoutZoneInput> | ComplaintCreateWithoutZoneInput[] | ComplaintUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutZoneInput | ComplaintCreateOrConnectWithoutZoneInput[]
    createMany?: ComplaintCreateManyZoneInputEnvelope
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
  }

  export type UserUpdateManyWithoutZoneNestedInput = {
    create?: XOR<UserCreateWithoutZoneInput, UserUncheckedCreateWithoutZoneInput> | UserCreateWithoutZoneInput[] | UserUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: UserCreateOrConnectWithoutZoneInput | UserCreateOrConnectWithoutZoneInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutZoneInput | UserUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: UserCreateManyZoneInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutZoneInput | UserUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: UserUpdateManyWithWhereWithoutZoneInput | UserUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type CollectionPointUpdateManyWithoutZoneNestedInput = {
    create?: XOR<CollectionPointCreateWithoutZoneInput, CollectionPointUncheckedCreateWithoutZoneInput> | CollectionPointCreateWithoutZoneInput[] | CollectionPointUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CollectionPointCreateOrConnectWithoutZoneInput | CollectionPointCreateOrConnectWithoutZoneInput[]
    upsert?: CollectionPointUpsertWithWhereUniqueWithoutZoneInput | CollectionPointUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: CollectionPointCreateManyZoneInputEnvelope
    set?: CollectionPointWhereUniqueInput | CollectionPointWhereUniqueInput[]
    disconnect?: CollectionPointWhereUniqueInput | CollectionPointWhereUniqueInput[]
    delete?: CollectionPointWhereUniqueInput | CollectionPointWhereUniqueInput[]
    connect?: CollectionPointWhereUniqueInput | CollectionPointWhereUniqueInput[]
    update?: CollectionPointUpdateWithWhereUniqueWithoutZoneInput | CollectionPointUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: CollectionPointUpdateManyWithWhereWithoutZoneInput | CollectionPointUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: CollectionPointScalarWhereInput | CollectionPointScalarWhereInput[]
  }

  export type WasteScheduleUpdateManyWithoutZoneNestedInput = {
    create?: XOR<WasteScheduleCreateWithoutZoneInput, WasteScheduleUncheckedCreateWithoutZoneInput> | WasteScheduleCreateWithoutZoneInput[] | WasteScheduleUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: WasteScheduleCreateOrConnectWithoutZoneInput | WasteScheduleCreateOrConnectWithoutZoneInput[]
    upsert?: WasteScheduleUpsertWithWhereUniqueWithoutZoneInput | WasteScheduleUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: WasteScheduleCreateManyZoneInputEnvelope
    set?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    disconnect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    delete?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    connect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    update?: WasteScheduleUpdateWithWhereUniqueWithoutZoneInput | WasteScheduleUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: WasteScheduleUpdateManyWithWhereWithoutZoneInput | WasteScheduleUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: WasteScheduleScalarWhereInput | WasteScheduleScalarWhereInput[]
  }

  export type ComplaintUpdateManyWithoutZoneNestedInput = {
    create?: XOR<ComplaintCreateWithoutZoneInput, ComplaintUncheckedCreateWithoutZoneInput> | ComplaintCreateWithoutZoneInput[] | ComplaintUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutZoneInput | ComplaintCreateOrConnectWithoutZoneInput[]
    upsert?: ComplaintUpsertWithWhereUniqueWithoutZoneInput | ComplaintUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: ComplaintCreateManyZoneInputEnvelope
    set?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    disconnect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    delete?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    update?: ComplaintUpdateWithWhereUniqueWithoutZoneInput | ComplaintUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: ComplaintUpdateManyWithWhereWithoutZoneInput | ComplaintUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: ComplaintScalarWhereInput | ComplaintScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutZoneNestedInput = {
    create?: XOR<UserCreateWithoutZoneInput, UserUncheckedCreateWithoutZoneInput> | UserCreateWithoutZoneInput[] | UserUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: UserCreateOrConnectWithoutZoneInput | UserCreateOrConnectWithoutZoneInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutZoneInput | UserUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: UserCreateManyZoneInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutZoneInput | UserUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: UserUpdateManyWithWhereWithoutZoneInput | UserUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type CollectionPointUncheckedUpdateManyWithoutZoneNestedInput = {
    create?: XOR<CollectionPointCreateWithoutZoneInput, CollectionPointUncheckedCreateWithoutZoneInput> | CollectionPointCreateWithoutZoneInput[] | CollectionPointUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CollectionPointCreateOrConnectWithoutZoneInput | CollectionPointCreateOrConnectWithoutZoneInput[]
    upsert?: CollectionPointUpsertWithWhereUniqueWithoutZoneInput | CollectionPointUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: CollectionPointCreateManyZoneInputEnvelope
    set?: CollectionPointWhereUniqueInput | CollectionPointWhereUniqueInput[]
    disconnect?: CollectionPointWhereUniqueInput | CollectionPointWhereUniqueInput[]
    delete?: CollectionPointWhereUniqueInput | CollectionPointWhereUniqueInput[]
    connect?: CollectionPointWhereUniqueInput | CollectionPointWhereUniqueInput[]
    update?: CollectionPointUpdateWithWhereUniqueWithoutZoneInput | CollectionPointUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: CollectionPointUpdateManyWithWhereWithoutZoneInput | CollectionPointUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: CollectionPointScalarWhereInput | CollectionPointScalarWhereInput[]
  }

  export type WasteScheduleUncheckedUpdateManyWithoutZoneNestedInput = {
    create?: XOR<WasteScheduleCreateWithoutZoneInput, WasteScheduleUncheckedCreateWithoutZoneInput> | WasteScheduleCreateWithoutZoneInput[] | WasteScheduleUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: WasteScheduleCreateOrConnectWithoutZoneInput | WasteScheduleCreateOrConnectWithoutZoneInput[]
    upsert?: WasteScheduleUpsertWithWhereUniqueWithoutZoneInput | WasteScheduleUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: WasteScheduleCreateManyZoneInputEnvelope
    set?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    disconnect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    delete?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    connect?: WasteScheduleWhereUniqueInput | WasteScheduleWhereUniqueInput[]
    update?: WasteScheduleUpdateWithWhereUniqueWithoutZoneInput | WasteScheduleUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: WasteScheduleUpdateManyWithWhereWithoutZoneInput | WasteScheduleUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: WasteScheduleScalarWhereInput | WasteScheduleScalarWhereInput[]
  }

  export type ComplaintUncheckedUpdateManyWithoutZoneNestedInput = {
    create?: XOR<ComplaintCreateWithoutZoneInput, ComplaintUncheckedCreateWithoutZoneInput> | ComplaintCreateWithoutZoneInput[] | ComplaintUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ComplaintCreateOrConnectWithoutZoneInput | ComplaintCreateOrConnectWithoutZoneInput[]
    upsert?: ComplaintUpsertWithWhereUniqueWithoutZoneInput | ComplaintUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: ComplaintCreateManyZoneInputEnvelope
    set?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    disconnect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    delete?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    connect?: ComplaintWhereUniqueInput | ComplaintWhereUniqueInput[]
    update?: ComplaintUpdateWithWhereUniqueWithoutZoneInput | ComplaintUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: ComplaintUpdateManyWithWhereWithoutZoneInput | ComplaintUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: ComplaintScalarWhereInput | ComplaintScalarWhereInput[]
  }

  export type ZoneCreateNestedOneWithoutCollectionPointsInput = {
    create?: XOR<ZoneCreateWithoutCollectionPointsInput, ZoneUncheckedCreateWithoutCollectionPointsInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutCollectionPointsInput
    connect?: ZoneWhereUniqueInput
  }

  export type CollectionCreateNestedManyWithoutCollectionPointInput = {
    create?: XOR<CollectionCreateWithoutCollectionPointInput, CollectionUncheckedCreateWithoutCollectionPointInput> | CollectionCreateWithoutCollectionPointInput[] | CollectionUncheckedCreateWithoutCollectionPointInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutCollectionPointInput | CollectionCreateOrConnectWithoutCollectionPointInput[]
    createMany?: CollectionCreateManyCollectionPointInputEnvelope
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
  }

  export type CollectionUncheckedCreateNestedManyWithoutCollectionPointInput = {
    create?: XOR<CollectionCreateWithoutCollectionPointInput, CollectionUncheckedCreateWithoutCollectionPointInput> | CollectionCreateWithoutCollectionPointInput[] | CollectionUncheckedCreateWithoutCollectionPointInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutCollectionPointInput | CollectionCreateOrConnectWithoutCollectionPointInput[]
    createMany?: CollectionCreateManyCollectionPointInputEnvelope
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ZoneUpdateOneRequiredWithoutCollectionPointsNestedInput = {
    create?: XOR<ZoneCreateWithoutCollectionPointsInput, ZoneUncheckedCreateWithoutCollectionPointsInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutCollectionPointsInput
    upsert?: ZoneUpsertWithoutCollectionPointsInput
    connect?: ZoneWhereUniqueInput
    update?: XOR<XOR<ZoneUpdateToOneWithWhereWithoutCollectionPointsInput, ZoneUpdateWithoutCollectionPointsInput>, ZoneUncheckedUpdateWithoutCollectionPointsInput>
  }

  export type CollectionUpdateManyWithoutCollectionPointNestedInput = {
    create?: XOR<CollectionCreateWithoutCollectionPointInput, CollectionUncheckedCreateWithoutCollectionPointInput> | CollectionCreateWithoutCollectionPointInput[] | CollectionUncheckedCreateWithoutCollectionPointInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutCollectionPointInput | CollectionCreateOrConnectWithoutCollectionPointInput[]
    upsert?: CollectionUpsertWithWhereUniqueWithoutCollectionPointInput | CollectionUpsertWithWhereUniqueWithoutCollectionPointInput[]
    createMany?: CollectionCreateManyCollectionPointInputEnvelope
    set?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    disconnect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    delete?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    update?: CollectionUpdateWithWhereUniqueWithoutCollectionPointInput | CollectionUpdateWithWhereUniqueWithoutCollectionPointInput[]
    updateMany?: CollectionUpdateManyWithWhereWithoutCollectionPointInput | CollectionUpdateManyWithWhereWithoutCollectionPointInput[]
    deleteMany?: CollectionScalarWhereInput | CollectionScalarWhereInput[]
  }

  export type CollectionUncheckedUpdateManyWithoutCollectionPointNestedInput = {
    create?: XOR<CollectionCreateWithoutCollectionPointInput, CollectionUncheckedCreateWithoutCollectionPointInput> | CollectionCreateWithoutCollectionPointInput[] | CollectionUncheckedCreateWithoutCollectionPointInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutCollectionPointInput | CollectionCreateOrConnectWithoutCollectionPointInput[]
    upsert?: CollectionUpsertWithWhereUniqueWithoutCollectionPointInput | CollectionUpsertWithWhereUniqueWithoutCollectionPointInput[]
    createMany?: CollectionCreateManyCollectionPointInputEnvelope
    set?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    disconnect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    delete?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    update?: CollectionUpdateWithWhereUniqueWithoutCollectionPointInput | CollectionUpdateWithWhereUniqueWithoutCollectionPointInput[]
    updateMany?: CollectionUpdateManyWithWhereWithoutCollectionPointInput | CollectionUpdateManyWithWhereWithoutCollectionPointInput[]
    deleteMany?: CollectionScalarWhereInput | CollectionScalarWhereInput[]
  }

  export type ZoneCreateNestedOneWithoutSchedulesInput = {
    create?: XOR<ZoneCreateWithoutSchedulesInput, ZoneUncheckedCreateWithoutSchedulesInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutSchedulesInput
    connect?: ZoneWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutSchedulesAssignedInput = {
    create?: XOR<UserCreateWithoutSchedulesAssignedInput, UserUncheckedCreateWithoutSchedulesAssignedInput>
    connectOrCreate?: UserCreateOrConnectWithoutSchedulesAssignedInput
    connect?: UserWhereUniqueInput
  }

  export type CollectionCreateNestedManyWithoutScheduleInput = {
    create?: XOR<CollectionCreateWithoutScheduleInput, CollectionUncheckedCreateWithoutScheduleInput> | CollectionCreateWithoutScheduleInput[] | CollectionUncheckedCreateWithoutScheduleInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutScheduleInput | CollectionCreateOrConnectWithoutScheduleInput[]
    createMany?: CollectionCreateManyScheduleInputEnvelope
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
  }

  export type CollectionUncheckedCreateNestedManyWithoutScheduleInput = {
    create?: XOR<CollectionCreateWithoutScheduleInput, CollectionUncheckedCreateWithoutScheduleInput> | CollectionCreateWithoutScheduleInput[] | CollectionUncheckedCreateWithoutScheduleInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutScheduleInput | CollectionCreateOrConnectWithoutScheduleInput[]
    createMany?: CollectionCreateManyScheduleInputEnvelope
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
  }

  export type ZoneUpdateOneRequiredWithoutSchedulesNestedInput = {
    create?: XOR<ZoneCreateWithoutSchedulesInput, ZoneUncheckedCreateWithoutSchedulesInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutSchedulesInput
    upsert?: ZoneUpsertWithoutSchedulesInput
    connect?: ZoneWhereUniqueInput
    update?: XOR<XOR<ZoneUpdateToOneWithWhereWithoutSchedulesInput, ZoneUpdateWithoutSchedulesInput>, ZoneUncheckedUpdateWithoutSchedulesInput>
  }

  export type UserUpdateOneWithoutSchedulesAssignedNestedInput = {
    create?: XOR<UserCreateWithoutSchedulesAssignedInput, UserUncheckedCreateWithoutSchedulesAssignedInput>
    connectOrCreate?: UserCreateOrConnectWithoutSchedulesAssignedInput
    upsert?: UserUpsertWithoutSchedulesAssignedInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSchedulesAssignedInput, UserUpdateWithoutSchedulesAssignedInput>, UserUncheckedUpdateWithoutSchedulesAssignedInput>
  }

  export type CollectionUpdateManyWithoutScheduleNestedInput = {
    create?: XOR<CollectionCreateWithoutScheduleInput, CollectionUncheckedCreateWithoutScheduleInput> | CollectionCreateWithoutScheduleInput[] | CollectionUncheckedCreateWithoutScheduleInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutScheduleInput | CollectionCreateOrConnectWithoutScheduleInput[]
    upsert?: CollectionUpsertWithWhereUniqueWithoutScheduleInput | CollectionUpsertWithWhereUniqueWithoutScheduleInput[]
    createMany?: CollectionCreateManyScheduleInputEnvelope
    set?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    disconnect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    delete?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    update?: CollectionUpdateWithWhereUniqueWithoutScheduleInput | CollectionUpdateWithWhereUniqueWithoutScheduleInput[]
    updateMany?: CollectionUpdateManyWithWhereWithoutScheduleInput | CollectionUpdateManyWithWhereWithoutScheduleInput[]
    deleteMany?: CollectionScalarWhereInput | CollectionScalarWhereInput[]
  }

  export type CollectionUncheckedUpdateManyWithoutScheduleNestedInput = {
    create?: XOR<CollectionCreateWithoutScheduleInput, CollectionUncheckedCreateWithoutScheduleInput> | CollectionCreateWithoutScheduleInput[] | CollectionUncheckedCreateWithoutScheduleInput[]
    connectOrCreate?: CollectionCreateOrConnectWithoutScheduleInput | CollectionCreateOrConnectWithoutScheduleInput[]
    upsert?: CollectionUpsertWithWhereUniqueWithoutScheduleInput | CollectionUpsertWithWhereUniqueWithoutScheduleInput[]
    createMany?: CollectionCreateManyScheduleInputEnvelope
    set?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    disconnect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    delete?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    connect?: CollectionWhereUniqueInput | CollectionWhereUniqueInput[]
    update?: CollectionUpdateWithWhereUniqueWithoutScheduleInput | CollectionUpdateWithWhereUniqueWithoutScheduleInput[]
    updateMany?: CollectionUpdateManyWithWhereWithoutScheduleInput | CollectionUpdateManyWithWhereWithoutScheduleInput[]
    deleteMany?: CollectionScalarWhereInput | CollectionScalarWhereInput[]
  }

  export type WasteScheduleCreateNestedOneWithoutCollectionsInput = {
    create?: XOR<WasteScheduleCreateWithoutCollectionsInput, WasteScheduleUncheckedCreateWithoutCollectionsInput>
    connectOrCreate?: WasteScheduleCreateOrConnectWithoutCollectionsInput
    connect?: WasteScheduleWhereUniqueInput
  }

  export type CollectionPointCreateNestedOneWithoutCollectionsInput = {
    create?: XOR<CollectionPointCreateWithoutCollectionsInput, CollectionPointUncheckedCreateWithoutCollectionsInput>
    connectOrCreate?: CollectionPointCreateOrConnectWithoutCollectionsInput
    connect?: CollectionPointWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutCollectionsInput = {
    create?: XOR<UserCreateWithoutCollectionsInput, UserUncheckedCreateWithoutCollectionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCollectionsInput
    connect?: UserWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type WasteScheduleUpdateOneWithoutCollectionsNestedInput = {
    create?: XOR<WasteScheduleCreateWithoutCollectionsInput, WasteScheduleUncheckedCreateWithoutCollectionsInput>
    connectOrCreate?: WasteScheduleCreateOrConnectWithoutCollectionsInput
    upsert?: WasteScheduleUpsertWithoutCollectionsInput
    disconnect?: WasteScheduleWhereInput | boolean
    delete?: WasteScheduleWhereInput | boolean
    connect?: WasteScheduleWhereUniqueInput
    update?: XOR<XOR<WasteScheduleUpdateToOneWithWhereWithoutCollectionsInput, WasteScheduleUpdateWithoutCollectionsInput>, WasteScheduleUncheckedUpdateWithoutCollectionsInput>
  }

  export type CollectionPointUpdateOneRequiredWithoutCollectionsNestedInput = {
    create?: XOR<CollectionPointCreateWithoutCollectionsInput, CollectionPointUncheckedCreateWithoutCollectionsInput>
    connectOrCreate?: CollectionPointCreateOrConnectWithoutCollectionsInput
    upsert?: CollectionPointUpsertWithoutCollectionsInput
    connect?: CollectionPointWhereUniqueInput
    update?: XOR<XOR<CollectionPointUpdateToOneWithWhereWithoutCollectionsInput, CollectionPointUpdateWithoutCollectionsInput>, CollectionPointUncheckedUpdateWithoutCollectionsInput>
  }

  export type UserUpdateOneRequiredWithoutCollectionsNestedInput = {
    create?: XOR<UserCreateWithoutCollectionsInput, UserUncheckedCreateWithoutCollectionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCollectionsInput
    upsert?: UserUpsertWithoutCollectionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutCollectionsInput, UserUpdateWithoutCollectionsInput>, UserUncheckedUpdateWithoutCollectionsInput>
  }

  export type RecyclingRecordCreateNestedManyWithoutRecyclingCenterInput = {
    create?: XOR<RecyclingRecordCreateWithoutRecyclingCenterInput, RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput> | RecyclingRecordCreateWithoutRecyclingCenterInput[] | RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput[]
    connectOrCreate?: RecyclingRecordCreateOrConnectWithoutRecyclingCenterInput | RecyclingRecordCreateOrConnectWithoutRecyclingCenterInput[]
    createMany?: RecyclingRecordCreateManyRecyclingCenterInputEnvelope
    connect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
  }

  export type RecyclingRecordUncheckedCreateNestedManyWithoutRecyclingCenterInput = {
    create?: XOR<RecyclingRecordCreateWithoutRecyclingCenterInput, RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput> | RecyclingRecordCreateWithoutRecyclingCenterInput[] | RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput[]
    connectOrCreate?: RecyclingRecordCreateOrConnectWithoutRecyclingCenterInput | RecyclingRecordCreateOrConnectWithoutRecyclingCenterInput[]
    createMany?: RecyclingRecordCreateManyRecyclingCenterInputEnvelope
    connect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
  }

  export type RecyclingRecordUpdateManyWithoutRecyclingCenterNestedInput = {
    create?: XOR<RecyclingRecordCreateWithoutRecyclingCenterInput, RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput> | RecyclingRecordCreateWithoutRecyclingCenterInput[] | RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput[]
    connectOrCreate?: RecyclingRecordCreateOrConnectWithoutRecyclingCenterInput | RecyclingRecordCreateOrConnectWithoutRecyclingCenterInput[]
    upsert?: RecyclingRecordUpsertWithWhereUniqueWithoutRecyclingCenterInput | RecyclingRecordUpsertWithWhereUniqueWithoutRecyclingCenterInput[]
    createMany?: RecyclingRecordCreateManyRecyclingCenterInputEnvelope
    set?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    disconnect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    delete?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    connect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    update?: RecyclingRecordUpdateWithWhereUniqueWithoutRecyclingCenterInput | RecyclingRecordUpdateWithWhereUniqueWithoutRecyclingCenterInput[]
    updateMany?: RecyclingRecordUpdateManyWithWhereWithoutRecyclingCenterInput | RecyclingRecordUpdateManyWithWhereWithoutRecyclingCenterInput[]
    deleteMany?: RecyclingRecordScalarWhereInput | RecyclingRecordScalarWhereInput[]
  }

  export type RecyclingRecordUncheckedUpdateManyWithoutRecyclingCenterNestedInput = {
    create?: XOR<RecyclingRecordCreateWithoutRecyclingCenterInput, RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput> | RecyclingRecordCreateWithoutRecyclingCenterInput[] | RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput[]
    connectOrCreate?: RecyclingRecordCreateOrConnectWithoutRecyclingCenterInput | RecyclingRecordCreateOrConnectWithoutRecyclingCenterInput[]
    upsert?: RecyclingRecordUpsertWithWhereUniqueWithoutRecyclingCenterInput | RecyclingRecordUpsertWithWhereUniqueWithoutRecyclingCenterInput[]
    createMany?: RecyclingRecordCreateManyRecyclingCenterInputEnvelope
    set?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    disconnect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    delete?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    connect?: RecyclingRecordWhereUniqueInput | RecyclingRecordWhereUniqueInput[]
    update?: RecyclingRecordUpdateWithWhereUniqueWithoutRecyclingCenterInput | RecyclingRecordUpdateWithWhereUniqueWithoutRecyclingCenterInput[]
    updateMany?: RecyclingRecordUpdateManyWithWhereWithoutRecyclingCenterInput | RecyclingRecordUpdateManyWithWhereWithoutRecyclingCenterInput[]
    deleteMany?: RecyclingRecordScalarWhereInput | RecyclingRecordScalarWhereInput[]
  }

  export type RecyclingCenterCreateNestedOneWithoutRecyclingRecordsInput = {
    create?: XOR<RecyclingCenterCreateWithoutRecyclingRecordsInput, RecyclingCenterUncheckedCreateWithoutRecyclingRecordsInput>
    connectOrCreate?: RecyclingCenterCreateOrConnectWithoutRecyclingRecordsInput
    connect?: RecyclingCenterWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutRecyclingRecordsInput = {
    create?: XOR<UserCreateWithoutRecyclingRecordsInput, UserUncheckedCreateWithoutRecyclingRecordsInput>
    connectOrCreate?: UserCreateOrConnectWithoutRecyclingRecordsInput
    connect?: UserWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type RecyclingCenterUpdateOneRequiredWithoutRecyclingRecordsNestedInput = {
    create?: XOR<RecyclingCenterCreateWithoutRecyclingRecordsInput, RecyclingCenterUncheckedCreateWithoutRecyclingRecordsInput>
    connectOrCreate?: RecyclingCenterCreateOrConnectWithoutRecyclingRecordsInput
    upsert?: RecyclingCenterUpsertWithoutRecyclingRecordsInput
    connect?: RecyclingCenterWhereUniqueInput
    update?: XOR<XOR<RecyclingCenterUpdateToOneWithWhereWithoutRecyclingRecordsInput, RecyclingCenterUpdateWithoutRecyclingRecordsInput>, RecyclingCenterUncheckedUpdateWithoutRecyclingRecordsInput>
  }

  export type UserUpdateOneRequiredWithoutRecyclingRecordsNestedInput = {
    create?: XOR<UserCreateWithoutRecyclingRecordsInput, UserUncheckedCreateWithoutRecyclingRecordsInput>
    connectOrCreate?: UserCreateOrConnectWithoutRecyclingRecordsInput
    upsert?: UserUpsertWithoutRecyclingRecordsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutRecyclingRecordsInput, UserUpdateWithoutRecyclingRecordsInput>, UserUncheckedUpdateWithoutRecyclingRecordsInput>
  }

  export type UserCreateNestedOneWithoutComplaintsSubmittedInput = {
    create?: XOR<UserCreateWithoutComplaintsSubmittedInput, UserUncheckedCreateWithoutComplaintsSubmittedInput>
    connectOrCreate?: UserCreateOrConnectWithoutComplaintsSubmittedInput
    connect?: UserWhereUniqueInput
  }

  export type ZoneCreateNestedOneWithoutComplaintsInput = {
    create?: XOR<ZoneCreateWithoutComplaintsInput, ZoneUncheckedCreateWithoutComplaintsInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutComplaintsInput
    connect?: ZoneWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutComplaintsAssignedInput = {
    create?: XOR<UserCreateWithoutComplaintsAssignedInput, UserUncheckedCreateWithoutComplaintsAssignedInput>
    connectOrCreate?: UserCreateOrConnectWithoutComplaintsAssignedInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutComplaintsSubmittedNestedInput = {
    create?: XOR<UserCreateWithoutComplaintsSubmittedInput, UserUncheckedCreateWithoutComplaintsSubmittedInput>
    connectOrCreate?: UserCreateOrConnectWithoutComplaintsSubmittedInput
    upsert?: UserUpsertWithoutComplaintsSubmittedInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutComplaintsSubmittedInput, UserUpdateWithoutComplaintsSubmittedInput>, UserUncheckedUpdateWithoutComplaintsSubmittedInput>
  }

  export type ZoneUpdateOneWithoutComplaintsNestedInput = {
    create?: XOR<ZoneCreateWithoutComplaintsInput, ZoneUncheckedCreateWithoutComplaintsInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutComplaintsInput
    upsert?: ZoneUpsertWithoutComplaintsInput
    disconnect?: ZoneWhereInput | boolean
    delete?: ZoneWhereInput | boolean
    connect?: ZoneWhereUniqueInput
    update?: XOR<XOR<ZoneUpdateToOneWithWhereWithoutComplaintsInput, ZoneUpdateWithoutComplaintsInput>, ZoneUncheckedUpdateWithoutComplaintsInput>
  }

  export type UserUpdateOneWithoutComplaintsAssignedNestedInput = {
    create?: XOR<UserCreateWithoutComplaintsAssignedInput, UserUncheckedCreateWithoutComplaintsAssignedInput>
    connectOrCreate?: UserCreateOrConnectWithoutComplaintsAssignedInput
    upsert?: UserUpsertWithoutComplaintsAssignedInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutComplaintsAssignedInput, UserUpdateWithoutComplaintsAssignedInput>, UserUncheckedUpdateWithoutComplaintsAssignedInput>
  }

  export type UserCreateNestedOneWithoutActivityLogsInput = {
    create?: XOR<UserCreateWithoutActivityLogsInput, UserUncheckedCreateWithoutActivityLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutActivityLogsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutActivityLogsNestedInput = {
    create?: XOR<UserCreateWithoutActivityLogsInput, UserUncheckedCreateWithoutActivityLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutActivityLogsInput
    upsert?: UserUpsertWithoutActivityLogsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutActivityLogsInput, UserUpdateWithoutActivityLogsInput>, UserUncheckedUpdateWithoutActivityLogsInput>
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
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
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

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ZoneCreateWithoutUsersInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    collectionPoints?: CollectionPointCreateNestedManyWithoutZoneInput
    schedules?: WasteScheduleCreateNestedManyWithoutZoneInput
    complaints?: ComplaintCreateNestedManyWithoutZoneInput
  }

  export type ZoneUncheckedCreateWithoutUsersInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    collectionPoints?: CollectionPointUncheckedCreateNestedManyWithoutZoneInput
    schedules?: WasteScheduleUncheckedCreateNestedManyWithoutZoneInput
    complaints?: ComplaintUncheckedCreateNestedManyWithoutZoneInput
  }

  export type ZoneCreateOrConnectWithoutUsersInput = {
    where: ZoneWhereUniqueInput
    create: XOR<ZoneCreateWithoutUsersInput, ZoneUncheckedCreateWithoutUsersInput>
  }

  export type WasteScheduleCreateWithoutCollectorInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone: ZoneCreateNestedOneWithoutSchedulesInput
    collections?: CollectionCreateNestedManyWithoutScheduleInput
  }

  export type WasteScheduleUncheckedCreateWithoutCollectorInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    zoneId: string
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    collections?: CollectionUncheckedCreateNestedManyWithoutScheduleInput
  }

  export type WasteScheduleCreateOrConnectWithoutCollectorInput = {
    where: WasteScheduleWhereUniqueInput
    create: XOR<WasteScheduleCreateWithoutCollectorInput, WasteScheduleUncheckedCreateWithoutCollectorInput>
  }

  export type WasteScheduleCreateManyCollectorInputEnvelope = {
    data: WasteScheduleCreateManyCollectorInput | WasteScheduleCreateManyCollectorInput[]
  }

  export type CollectionCreateWithoutCollectorInput = {
    id?: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedule?: WasteScheduleCreateNestedOneWithoutCollectionsInput
    collectionPoint: CollectionPointCreateNestedOneWithoutCollectionsInput
  }

  export type CollectionUncheckedCreateWithoutCollectorInput = {
    id?: string
    scheduleId?: string | null
    collectionPointId: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionCreateOrConnectWithoutCollectorInput = {
    where: CollectionWhereUniqueInput
    create: XOR<CollectionCreateWithoutCollectorInput, CollectionUncheckedCreateWithoutCollectorInput>
  }

  export type CollectionCreateManyCollectorInputEnvelope = {
    data: CollectionCreateManyCollectorInput | CollectionCreateManyCollectorInput[]
  }

  export type RecyclingRecordCreateWithoutCollectorInput = {
    id?: string
    wasteType: string
    quantity: number
    unit?: string
    notes?: string | null
    deliveredAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    recyclingCenter: RecyclingCenterCreateNestedOneWithoutRecyclingRecordsInput
  }

  export type RecyclingRecordUncheckedCreateWithoutCollectorInput = {
    id?: string
    wasteType: string
    quantity: number
    unit?: string
    recyclingCenterId: string
    notes?: string | null
    deliveredAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RecyclingRecordCreateOrConnectWithoutCollectorInput = {
    where: RecyclingRecordWhereUniqueInput
    create: XOR<RecyclingRecordCreateWithoutCollectorInput, RecyclingRecordUncheckedCreateWithoutCollectorInput>
  }

  export type RecyclingRecordCreateManyCollectorInputEnvelope = {
    data: RecyclingRecordCreateManyCollectorInput | RecyclingRecordCreateManyCollectorInput[]
  }

  export type ComplaintCreateWithoutSubmitterInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone?: ZoneCreateNestedOneWithoutComplaintsInput
    assignedTo?: UserCreateNestedOneWithoutComplaintsAssignedInput
  }

  export type ComplaintUncheckedCreateWithoutSubmitterInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    zoneId?: string | null
    assignedToId?: string | null
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ComplaintCreateOrConnectWithoutSubmitterInput = {
    where: ComplaintWhereUniqueInput
    create: XOR<ComplaintCreateWithoutSubmitterInput, ComplaintUncheckedCreateWithoutSubmitterInput>
  }

  export type ComplaintCreateManySubmitterInputEnvelope = {
    data: ComplaintCreateManySubmitterInput | ComplaintCreateManySubmitterInput[]
  }

  export type ComplaintCreateWithoutAssignedToInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    submitter: UserCreateNestedOneWithoutComplaintsSubmittedInput
    zone?: ZoneCreateNestedOneWithoutComplaintsInput
  }

  export type ComplaintUncheckedCreateWithoutAssignedToInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    submitterId: string
    zoneId?: string | null
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ComplaintCreateOrConnectWithoutAssignedToInput = {
    where: ComplaintWhereUniqueInput
    create: XOR<ComplaintCreateWithoutAssignedToInput, ComplaintUncheckedCreateWithoutAssignedToInput>
  }

  export type ComplaintCreateManyAssignedToInputEnvelope = {
    data: ComplaintCreateManyAssignedToInput | ComplaintCreateManyAssignedToInput[]
  }

  export type ActivityLogCreateWithoutUserInput = {
    id?: string
    action: string
    entityType: string
    entityId?: string | null
    details?: string | null
    ipAddress?: string | null
    createdAt?: Date | string
  }

  export type ActivityLogUncheckedCreateWithoutUserInput = {
    id?: string
    action: string
    entityType: string
    entityId?: string | null
    details?: string | null
    ipAddress?: string | null
    createdAt?: Date | string
  }

  export type ActivityLogCreateOrConnectWithoutUserInput = {
    where: ActivityLogWhereUniqueInput
    create: XOR<ActivityLogCreateWithoutUserInput, ActivityLogUncheckedCreateWithoutUserInput>
  }

  export type ActivityLogCreateManyUserInputEnvelope = {
    data: ActivityLogCreateManyUserInput | ActivityLogCreateManyUserInput[]
  }

  export type ZoneUpsertWithoutUsersInput = {
    update: XOR<ZoneUpdateWithoutUsersInput, ZoneUncheckedUpdateWithoutUsersInput>
    create: XOR<ZoneCreateWithoutUsersInput, ZoneUncheckedCreateWithoutUsersInput>
    where?: ZoneWhereInput
  }

  export type ZoneUpdateToOneWithWhereWithoutUsersInput = {
    where?: ZoneWhereInput
    data: XOR<ZoneUpdateWithoutUsersInput, ZoneUncheckedUpdateWithoutUsersInput>
  }

  export type ZoneUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collectionPoints?: CollectionPointUpdateManyWithoutZoneNestedInput
    schedules?: WasteScheduleUpdateManyWithoutZoneNestedInput
    complaints?: ComplaintUpdateManyWithoutZoneNestedInput
  }

  export type ZoneUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collectionPoints?: CollectionPointUncheckedUpdateManyWithoutZoneNestedInput
    schedules?: WasteScheduleUncheckedUpdateManyWithoutZoneNestedInput
    complaints?: ComplaintUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type WasteScheduleUpsertWithWhereUniqueWithoutCollectorInput = {
    where: WasteScheduleWhereUniqueInput
    update: XOR<WasteScheduleUpdateWithoutCollectorInput, WasteScheduleUncheckedUpdateWithoutCollectorInput>
    create: XOR<WasteScheduleCreateWithoutCollectorInput, WasteScheduleUncheckedCreateWithoutCollectorInput>
  }

  export type WasteScheduleUpdateWithWhereUniqueWithoutCollectorInput = {
    where: WasteScheduleWhereUniqueInput
    data: XOR<WasteScheduleUpdateWithoutCollectorInput, WasteScheduleUncheckedUpdateWithoutCollectorInput>
  }

  export type WasteScheduleUpdateManyWithWhereWithoutCollectorInput = {
    where: WasteScheduleScalarWhereInput
    data: XOR<WasteScheduleUpdateManyMutationInput, WasteScheduleUncheckedUpdateManyWithoutCollectorInput>
  }

  export type WasteScheduleScalarWhereInput = {
    AND?: WasteScheduleScalarWhereInput | WasteScheduleScalarWhereInput[]
    OR?: WasteScheduleScalarWhereInput[]
    NOT?: WasteScheduleScalarWhereInput | WasteScheduleScalarWhereInput[]
    id?: StringFilter<"WasteSchedule"> | string
    date?: DateTimeFilter<"WasteSchedule"> | Date | string
    wasteType?: StringFilter<"WasteSchedule"> | string
    status?: StringFilter<"WasteSchedule"> | string
    zoneId?: StringFilter<"WasteSchedule"> | string
    collectorId?: StringNullableFilter<"WasteSchedule"> | string | null
    notes?: StringNullableFilter<"WasteSchedule"> | string | null
    createdAt?: DateTimeFilter<"WasteSchedule"> | Date | string
    updatedAt?: DateTimeFilter<"WasteSchedule"> | Date | string
  }

  export type CollectionUpsertWithWhereUniqueWithoutCollectorInput = {
    where: CollectionWhereUniqueInput
    update: XOR<CollectionUpdateWithoutCollectorInput, CollectionUncheckedUpdateWithoutCollectorInput>
    create: XOR<CollectionCreateWithoutCollectorInput, CollectionUncheckedCreateWithoutCollectorInput>
  }

  export type CollectionUpdateWithWhereUniqueWithoutCollectorInput = {
    where: CollectionWhereUniqueInput
    data: XOR<CollectionUpdateWithoutCollectorInput, CollectionUncheckedUpdateWithoutCollectorInput>
  }

  export type CollectionUpdateManyWithWhereWithoutCollectorInput = {
    where: CollectionScalarWhereInput
    data: XOR<CollectionUpdateManyMutationInput, CollectionUncheckedUpdateManyWithoutCollectorInput>
  }

  export type CollectionScalarWhereInput = {
    AND?: CollectionScalarWhereInput | CollectionScalarWhereInput[]
    OR?: CollectionScalarWhereInput[]
    NOT?: CollectionScalarWhereInput | CollectionScalarWhereInput[]
    id?: StringFilter<"Collection"> | string
    scheduleId?: StringNullableFilter<"Collection"> | string | null
    collectionPointId?: StringFilter<"Collection"> | string
    collectorId?: StringFilter<"Collection"> | string
    status?: StringFilter<"Collection"> | string
    wasteType?: StringFilter<"Collection"> | string
    quantity?: FloatNullableFilter<"Collection"> | number | null
    unit?: StringFilter<"Collection"> | string
    remarks?: StringNullableFilter<"Collection"> | string | null
    collectedAt?: DateTimeNullableFilter<"Collection"> | Date | string | null
    createdAt?: DateTimeFilter<"Collection"> | Date | string
    updatedAt?: DateTimeFilter<"Collection"> | Date | string
  }

  export type RecyclingRecordUpsertWithWhereUniqueWithoutCollectorInput = {
    where: RecyclingRecordWhereUniqueInput
    update: XOR<RecyclingRecordUpdateWithoutCollectorInput, RecyclingRecordUncheckedUpdateWithoutCollectorInput>
    create: XOR<RecyclingRecordCreateWithoutCollectorInput, RecyclingRecordUncheckedCreateWithoutCollectorInput>
  }

  export type RecyclingRecordUpdateWithWhereUniqueWithoutCollectorInput = {
    where: RecyclingRecordWhereUniqueInput
    data: XOR<RecyclingRecordUpdateWithoutCollectorInput, RecyclingRecordUncheckedUpdateWithoutCollectorInput>
  }

  export type RecyclingRecordUpdateManyWithWhereWithoutCollectorInput = {
    where: RecyclingRecordScalarWhereInput
    data: XOR<RecyclingRecordUpdateManyMutationInput, RecyclingRecordUncheckedUpdateManyWithoutCollectorInput>
  }

  export type RecyclingRecordScalarWhereInput = {
    AND?: RecyclingRecordScalarWhereInput | RecyclingRecordScalarWhereInput[]
    OR?: RecyclingRecordScalarWhereInput[]
    NOT?: RecyclingRecordScalarWhereInput | RecyclingRecordScalarWhereInput[]
    id?: StringFilter<"RecyclingRecord"> | string
    wasteType?: StringFilter<"RecyclingRecord"> | string
    quantity?: FloatFilter<"RecyclingRecord"> | number
    unit?: StringFilter<"RecyclingRecord"> | string
    recyclingCenterId?: StringFilter<"RecyclingRecord"> | string
    collectorId?: StringFilter<"RecyclingRecord"> | string
    notes?: StringNullableFilter<"RecyclingRecord"> | string | null
    deliveredAt?: DateTimeFilter<"RecyclingRecord"> | Date | string
    createdAt?: DateTimeFilter<"RecyclingRecord"> | Date | string
    updatedAt?: DateTimeFilter<"RecyclingRecord"> | Date | string
  }

  export type ComplaintUpsertWithWhereUniqueWithoutSubmitterInput = {
    where: ComplaintWhereUniqueInput
    update: XOR<ComplaintUpdateWithoutSubmitterInput, ComplaintUncheckedUpdateWithoutSubmitterInput>
    create: XOR<ComplaintCreateWithoutSubmitterInput, ComplaintUncheckedCreateWithoutSubmitterInput>
  }

  export type ComplaintUpdateWithWhereUniqueWithoutSubmitterInput = {
    where: ComplaintWhereUniqueInput
    data: XOR<ComplaintUpdateWithoutSubmitterInput, ComplaintUncheckedUpdateWithoutSubmitterInput>
  }

  export type ComplaintUpdateManyWithWhereWithoutSubmitterInput = {
    where: ComplaintScalarWhereInput
    data: XOR<ComplaintUpdateManyMutationInput, ComplaintUncheckedUpdateManyWithoutSubmitterInput>
  }

  export type ComplaintScalarWhereInput = {
    AND?: ComplaintScalarWhereInput | ComplaintScalarWhereInput[]
    OR?: ComplaintScalarWhereInput[]
    NOT?: ComplaintScalarWhereInput | ComplaintScalarWhereInput[]
    id?: StringFilter<"Complaint"> | string
    type?: StringFilter<"Complaint"> | string
    location?: StringFilter<"Complaint"> | string
    description?: StringFilter<"Complaint"> | string
    imageUrl?: StringNullableFilter<"Complaint"> | string | null
    status?: StringFilter<"Complaint"> | string
    priority?: StringFilter<"Complaint"> | string
    submitterId?: StringFilter<"Complaint"> | string
    zoneId?: StringNullableFilter<"Complaint"> | string | null
    assignedToId?: StringNullableFilter<"Complaint"> | string | null
    resolution?: StringNullableFilter<"Complaint"> | string | null
    resolvedAt?: DateTimeNullableFilter<"Complaint"> | Date | string | null
    createdAt?: DateTimeFilter<"Complaint"> | Date | string
    updatedAt?: DateTimeFilter<"Complaint"> | Date | string
  }

  export type ComplaintUpsertWithWhereUniqueWithoutAssignedToInput = {
    where: ComplaintWhereUniqueInput
    update: XOR<ComplaintUpdateWithoutAssignedToInput, ComplaintUncheckedUpdateWithoutAssignedToInput>
    create: XOR<ComplaintCreateWithoutAssignedToInput, ComplaintUncheckedCreateWithoutAssignedToInput>
  }

  export type ComplaintUpdateWithWhereUniqueWithoutAssignedToInput = {
    where: ComplaintWhereUniqueInput
    data: XOR<ComplaintUpdateWithoutAssignedToInput, ComplaintUncheckedUpdateWithoutAssignedToInput>
  }

  export type ComplaintUpdateManyWithWhereWithoutAssignedToInput = {
    where: ComplaintScalarWhereInput
    data: XOR<ComplaintUpdateManyMutationInput, ComplaintUncheckedUpdateManyWithoutAssignedToInput>
  }

  export type ActivityLogUpsertWithWhereUniqueWithoutUserInput = {
    where: ActivityLogWhereUniqueInput
    update: XOR<ActivityLogUpdateWithoutUserInput, ActivityLogUncheckedUpdateWithoutUserInput>
    create: XOR<ActivityLogCreateWithoutUserInput, ActivityLogUncheckedCreateWithoutUserInput>
  }

  export type ActivityLogUpdateWithWhereUniqueWithoutUserInput = {
    where: ActivityLogWhereUniqueInput
    data: XOR<ActivityLogUpdateWithoutUserInput, ActivityLogUncheckedUpdateWithoutUserInput>
  }

  export type ActivityLogUpdateManyWithWhereWithoutUserInput = {
    where: ActivityLogScalarWhereInput
    data: XOR<ActivityLogUpdateManyMutationInput, ActivityLogUncheckedUpdateManyWithoutUserInput>
  }

  export type ActivityLogScalarWhereInput = {
    AND?: ActivityLogScalarWhereInput | ActivityLogScalarWhereInput[]
    OR?: ActivityLogScalarWhereInput[]
    NOT?: ActivityLogScalarWhereInput | ActivityLogScalarWhereInput[]
    id?: StringFilter<"ActivityLog"> | string
    action?: StringFilter<"ActivityLog"> | string
    entityType?: StringFilter<"ActivityLog"> | string
    entityId?: StringNullableFilter<"ActivityLog"> | string | null
    userId?: StringFilter<"ActivityLog"> | string
    details?: StringNullableFilter<"ActivityLog"> | string | null
    ipAddress?: StringNullableFilter<"ActivityLog"> | string | null
    createdAt?: DateTimeFilter<"ActivityLog"> | Date | string
  }

  export type UserCreateWithoutZoneInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedulesAssigned?: WasteScheduleCreateNestedManyWithoutCollectorInput
    collections?: CollectionCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutZoneInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedulesAssigned?: WasteScheduleUncheckedCreateNestedManyWithoutCollectorInput
    collections?: CollectionUncheckedCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordUncheckedCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintUncheckedCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintUncheckedCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutZoneInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutZoneInput, UserUncheckedCreateWithoutZoneInput>
  }

  export type UserCreateManyZoneInputEnvelope = {
    data: UserCreateManyZoneInput | UserCreateManyZoneInput[]
  }

  export type CollectionPointCreateWithoutZoneInput = {
    id?: string
    name: string
    type?: string
    address: string
    latitude?: number | null
    longitude?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    collections?: CollectionCreateNestedManyWithoutCollectionPointInput
  }

  export type CollectionPointUncheckedCreateWithoutZoneInput = {
    id?: string
    name: string
    type?: string
    address: string
    latitude?: number | null
    longitude?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    collections?: CollectionUncheckedCreateNestedManyWithoutCollectionPointInput
  }

  export type CollectionPointCreateOrConnectWithoutZoneInput = {
    where: CollectionPointWhereUniqueInput
    create: XOR<CollectionPointCreateWithoutZoneInput, CollectionPointUncheckedCreateWithoutZoneInput>
  }

  export type CollectionPointCreateManyZoneInputEnvelope = {
    data: CollectionPointCreateManyZoneInput | CollectionPointCreateManyZoneInput[]
  }

  export type WasteScheduleCreateWithoutZoneInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    collector?: UserCreateNestedOneWithoutSchedulesAssignedInput
    collections?: CollectionCreateNestedManyWithoutScheduleInput
  }

  export type WasteScheduleUncheckedCreateWithoutZoneInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    collectorId?: string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    collections?: CollectionUncheckedCreateNestedManyWithoutScheduleInput
  }

  export type WasteScheduleCreateOrConnectWithoutZoneInput = {
    where: WasteScheduleWhereUniqueInput
    create: XOR<WasteScheduleCreateWithoutZoneInput, WasteScheduleUncheckedCreateWithoutZoneInput>
  }

  export type WasteScheduleCreateManyZoneInputEnvelope = {
    data: WasteScheduleCreateManyZoneInput | WasteScheduleCreateManyZoneInput[]
  }

  export type ComplaintCreateWithoutZoneInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    submitter: UserCreateNestedOneWithoutComplaintsSubmittedInput
    assignedTo?: UserCreateNestedOneWithoutComplaintsAssignedInput
  }

  export type ComplaintUncheckedCreateWithoutZoneInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    submitterId: string
    assignedToId?: string | null
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ComplaintCreateOrConnectWithoutZoneInput = {
    where: ComplaintWhereUniqueInput
    create: XOR<ComplaintCreateWithoutZoneInput, ComplaintUncheckedCreateWithoutZoneInput>
  }

  export type ComplaintCreateManyZoneInputEnvelope = {
    data: ComplaintCreateManyZoneInput | ComplaintCreateManyZoneInput[]
  }

  export type UserUpsertWithWhereUniqueWithoutZoneInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutZoneInput, UserUncheckedUpdateWithoutZoneInput>
    create: XOR<UserCreateWithoutZoneInput, UserUncheckedCreateWithoutZoneInput>
  }

  export type UserUpdateWithWhereUniqueWithoutZoneInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutZoneInput, UserUncheckedUpdateWithoutZoneInput>
  }

  export type UserUpdateManyWithWhereWithoutZoneInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutZoneInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    address?: StringNullableFilter<"User"> | string | null
    zoneId?: StringNullableFilter<"User"> | string | null
    isActive?: BoolFilter<"User"> | boolean
    avatarUrl?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }

  export type CollectionPointUpsertWithWhereUniqueWithoutZoneInput = {
    where: CollectionPointWhereUniqueInput
    update: XOR<CollectionPointUpdateWithoutZoneInput, CollectionPointUncheckedUpdateWithoutZoneInput>
    create: XOR<CollectionPointCreateWithoutZoneInput, CollectionPointUncheckedCreateWithoutZoneInput>
  }

  export type CollectionPointUpdateWithWhereUniqueWithoutZoneInput = {
    where: CollectionPointWhereUniqueInput
    data: XOR<CollectionPointUpdateWithoutZoneInput, CollectionPointUncheckedUpdateWithoutZoneInput>
  }

  export type CollectionPointUpdateManyWithWhereWithoutZoneInput = {
    where: CollectionPointScalarWhereInput
    data: XOR<CollectionPointUpdateManyMutationInput, CollectionPointUncheckedUpdateManyWithoutZoneInput>
  }

  export type CollectionPointScalarWhereInput = {
    AND?: CollectionPointScalarWhereInput | CollectionPointScalarWhereInput[]
    OR?: CollectionPointScalarWhereInput[]
    NOT?: CollectionPointScalarWhereInput | CollectionPointScalarWhereInput[]
    id?: StringFilter<"CollectionPoint"> | string
    name?: StringFilter<"CollectionPoint"> | string
    type?: StringFilter<"CollectionPoint"> | string
    address?: StringFilter<"CollectionPoint"> | string
    latitude?: FloatNullableFilter<"CollectionPoint"> | number | null
    longitude?: FloatNullableFilter<"CollectionPoint"> | number | null
    zoneId?: StringFilter<"CollectionPoint"> | string
    isActive?: BoolFilter<"CollectionPoint"> | boolean
    createdAt?: DateTimeFilter<"CollectionPoint"> | Date | string
    updatedAt?: DateTimeFilter<"CollectionPoint"> | Date | string
  }

  export type WasteScheduleUpsertWithWhereUniqueWithoutZoneInput = {
    where: WasteScheduleWhereUniqueInput
    update: XOR<WasteScheduleUpdateWithoutZoneInput, WasteScheduleUncheckedUpdateWithoutZoneInput>
    create: XOR<WasteScheduleCreateWithoutZoneInput, WasteScheduleUncheckedCreateWithoutZoneInput>
  }

  export type WasteScheduleUpdateWithWhereUniqueWithoutZoneInput = {
    where: WasteScheduleWhereUniqueInput
    data: XOR<WasteScheduleUpdateWithoutZoneInput, WasteScheduleUncheckedUpdateWithoutZoneInput>
  }

  export type WasteScheduleUpdateManyWithWhereWithoutZoneInput = {
    where: WasteScheduleScalarWhereInput
    data: XOR<WasteScheduleUpdateManyMutationInput, WasteScheduleUncheckedUpdateManyWithoutZoneInput>
  }

  export type ComplaintUpsertWithWhereUniqueWithoutZoneInput = {
    where: ComplaintWhereUniqueInput
    update: XOR<ComplaintUpdateWithoutZoneInput, ComplaintUncheckedUpdateWithoutZoneInput>
    create: XOR<ComplaintCreateWithoutZoneInput, ComplaintUncheckedCreateWithoutZoneInput>
  }

  export type ComplaintUpdateWithWhereUniqueWithoutZoneInput = {
    where: ComplaintWhereUniqueInput
    data: XOR<ComplaintUpdateWithoutZoneInput, ComplaintUncheckedUpdateWithoutZoneInput>
  }

  export type ComplaintUpdateManyWithWhereWithoutZoneInput = {
    where: ComplaintScalarWhereInput
    data: XOR<ComplaintUpdateManyMutationInput, ComplaintUncheckedUpdateManyWithoutZoneInput>
  }

  export type ZoneCreateWithoutCollectionPointsInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserCreateNestedManyWithoutZoneInput
    schedules?: WasteScheduleCreateNestedManyWithoutZoneInput
    complaints?: ComplaintCreateNestedManyWithoutZoneInput
  }

  export type ZoneUncheckedCreateWithoutCollectionPointsInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserUncheckedCreateNestedManyWithoutZoneInput
    schedules?: WasteScheduleUncheckedCreateNestedManyWithoutZoneInput
    complaints?: ComplaintUncheckedCreateNestedManyWithoutZoneInput
  }

  export type ZoneCreateOrConnectWithoutCollectionPointsInput = {
    where: ZoneWhereUniqueInput
    create: XOR<ZoneCreateWithoutCollectionPointsInput, ZoneUncheckedCreateWithoutCollectionPointsInput>
  }

  export type CollectionCreateWithoutCollectionPointInput = {
    id?: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedule?: WasteScheduleCreateNestedOneWithoutCollectionsInput
    collector: UserCreateNestedOneWithoutCollectionsInput
  }

  export type CollectionUncheckedCreateWithoutCollectionPointInput = {
    id?: string
    scheduleId?: string | null
    collectorId: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionCreateOrConnectWithoutCollectionPointInput = {
    where: CollectionWhereUniqueInput
    create: XOR<CollectionCreateWithoutCollectionPointInput, CollectionUncheckedCreateWithoutCollectionPointInput>
  }

  export type CollectionCreateManyCollectionPointInputEnvelope = {
    data: CollectionCreateManyCollectionPointInput | CollectionCreateManyCollectionPointInput[]
  }

  export type ZoneUpsertWithoutCollectionPointsInput = {
    update: XOR<ZoneUpdateWithoutCollectionPointsInput, ZoneUncheckedUpdateWithoutCollectionPointsInput>
    create: XOR<ZoneCreateWithoutCollectionPointsInput, ZoneUncheckedCreateWithoutCollectionPointsInput>
    where?: ZoneWhereInput
  }

  export type ZoneUpdateToOneWithWhereWithoutCollectionPointsInput = {
    where?: ZoneWhereInput
    data: XOR<ZoneUpdateWithoutCollectionPointsInput, ZoneUncheckedUpdateWithoutCollectionPointsInput>
  }

  export type ZoneUpdateWithoutCollectionPointsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUpdateManyWithoutZoneNestedInput
    schedules?: WasteScheduleUpdateManyWithoutZoneNestedInput
    complaints?: ComplaintUpdateManyWithoutZoneNestedInput
  }

  export type ZoneUncheckedUpdateWithoutCollectionPointsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUncheckedUpdateManyWithoutZoneNestedInput
    schedules?: WasteScheduleUncheckedUpdateManyWithoutZoneNestedInput
    complaints?: ComplaintUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type CollectionUpsertWithWhereUniqueWithoutCollectionPointInput = {
    where: CollectionWhereUniqueInput
    update: XOR<CollectionUpdateWithoutCollectionPointInput, CollectionUncheckedUpdateWithoutCollectionPointInput>
    create: XOR<CollectionCreateWithoutCollectionPointInput, CollectionUncheckedCreateWithoutCollectionPointInput>
  }

  export type CollectionUpdateWithWhereUniqueWithoutCollectionPointInput = {
    where: CollectionWhereUniqueInput
    data: XOR<CollectionUpdateWithoutCollectionPointInput, CollectionUncheckedUpdateWithoutCollectionPointInput>
  }

  export type CollectionUpdateManyWithWhereWithoutCollectionPointInput = {
    where: CollectionScalarWhereInput
    data: XOR<CollectionUpdateManyMutationInput, CollectionUncheckedUpdateManyWithoutCollectionPointInput>
  }

  export type ZoneCreateWithoutSchedulesInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserCreateNestedManyWithoutZoneInput
    collectionPoints?: CollectionPointCreateNestedManyWithoutZoneInput
    complaints?: ComplaintCreateNestedManyWithoutZoneInput
  }

  export type ZoneUncheckedCreateWithoutSchedulesInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserUncheckedCreateNestedManyWithoutZoneInput
    collectionPoints?: CollectionPointUncheckedCreateNestedManyWithoutZoneInput
    complaints?: ComplaintUncheckedCreateNestedManyWithoutZoneInput
  }

  export type ZoneCreateOrConnectWithoutSchedulesInput = {
    where: ZoneWhereUniqueInput
    create: XOR<ZoneCreateWithoutSchedulesInput, ZoneUncheckedCreateWithoutSchedulesInput>
  }

  export type UserCreateWithoutSchedulesAssignedInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone?: ZoneCreateNestedOneWithoutUsersInput
    collections?: CollectionCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSchedulesAssignedInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    zoneId?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    collections?: CollectionUncheckedCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordUncheckedCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintUncheckedCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintUncheckedCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSchedulesAssignedInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSchedulesAssignedInput, UserUncheckedCreateWithoutSchedulesAssignedInput>
  }

  export type CollectionCreateWithoutScheduleInput = {
    id?: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    collectionPoint: CollectionPointCreateNestedOneWithoutCollectionsInput
    collector: UserCreateNestedOneWithoutCollectionsInput
  }

  export type CollectionUncheckedCreateWithoutScheduleInput = {
    id?: string
    collectionPointId: string
    collectorId: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionCreateOrConnectWithoutScheduleInput = {
    where: CollectionWhereUniqueInput
    create: XOR<CollectionCreateWithoutScheduleInput, CollectionUncheckedCreateWithoutScheduleInput>
  }

  export type CollectionCreateManyScheduleInputEnvelope = {
    data: CollectionCreateManyScheduleInput | CollectionCreateManyScheduleInput[]
  }

  export type ZoneUpsertWithoutSchedulesInput = {
    update: XOR<ZoneUpdateWithoutSchedulesInput, ZoneUncheckedUpdateWithoutSchedulesInput>
    create: XOR<ZoneCreateWithoutSchedulesInput, ZoneUncheckedCreateWithoutSchedulesInput>
    where?: ZoneWhereInput
  }

  export type ZoneUpdateToOneWithWhereWithoutSchedulesInput = {
    where?: ZoneWhereInput
    data: XOR<ZoneUpdateWithoutSchedulesInput, ZoneUncheckedUpdateWithoutSchedulesInput>
  }

  export type ZoneUpdateWithoutSchedulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUpdateManyWithoutZoneNestedInput
    collectionPoints?: CollectionPointUpdateManyWithoutZoneNestedInput
    complaints?: ComplaintUpdateManyWithoutZoneNestedInput
  }

  export type ZoneUncheckedUpdateWithoutSchedulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUncheckedUpdateManyWithoutZoneNestedInput
    collectionPoints?: CollectionPointUncheckedUpdateManyWithoutZoneNestedInput
    complaints?: ComplaintUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type UserUpsertWithoutSchedulesAssignedInput = {
    update: XOR<UserUpdateWithoutSchedulesAssignedInput, UserUncheckedUpdateWithoutSchedulesAssignedInput>
    create: XOR<UserCreateWithoutSchedulesAssignedInput, UserUncheckedCreateWithoutSchedulesAssignedInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSchedulesAssignedInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSchedulesAssignedInput, UserUncheckedUpdateWithoutSchedulesAssignedInput>
  }

  export type UserUpdateWithoutSchedulesAssignedInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneWithoutUsersNestedInput
    collections?: CollectionUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSchedulesAssignedInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collections?: CollectionUncheckedUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUncheckedUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUncheckedUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUncheckedUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type CollectionUpsertWithWhereUniqueWithoutScheduleInput = {
    where: CollectionWhereUniqueInput
    update: XOR<CollectionUpdateWithoutScheduleInput, CollectionUncheckedUpdateWithoutScheduleInput>
    create: XOR<CollectionCreateWithoutScheduleInput, CollectionUncheckedCreateWithoutScheduleInput>
  }

  export type CollectionUpdateWithWhereUniqueWithoutScheduleInput = {
    where: CollectionWhereUniqueInput
    data: XOR<CollectionUpdateWithoutScheduleInput, CollectionUncheckedUpdateWithoutScheduleInput>
  }

  export type CollectionUpdateManyWithWhereWithoutScheduleInput = {
    where: CollectionScalarWhereInput
    data: XOR<CollectionUpdateManyMutationInput, CollectionUncheckedUpdateManyWithoutScheduleInput>
  }

  export type WasteScheduleCreateWithoutCollectionsInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone: ZoneCreateNestedOneWithoutSchedulesInput
    collector?: UserCreateNestedOneWithoutSchedulesAssignedInput
  }

  export type WasteScheduleUncheckedCreateWithoutCollectionsInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    zoneId: string
    collectorId?: string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WasteScheduleCreateOrConnectWithoutCollectionsInput = {
    where: WasteScheduleWhereUniqueInput
    create: XOR<WasteScheduleCreateWithoutCollectionsInput, WasteScheduleUncheckedCreateWithoutCollectionsInput>
  }

  export type CollectionPointCreateWithoutCollectionsInput = {
    id?: string
    name: string
    type?: string
    address: string
    latitude?: number | null
    longitude?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    zone: ZoneCreateNestedOneWithoutCollectionPointsInput
  }

  export type CollectionPointUncheckedCreateWithoutCollectionsInput = {
    id?: string
    name: string
    type?: string
    address: string
    latitude?: number | null
    longitude?: number | null
    zoneId: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionPointCreateOrConnectWithoutCollectionsInput = {
    where: CollectionPointWhereUniqueInput
    create: XOR<CollectionPointCreateWithoutCollectionsInput, CollectionPointUncheckedCreateWithoutCollectionsInput>
  }

  export type UserCreateWithoutCollectionsInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone?: ZoneCreateNestedOneWithoutUsersInput
    schedulesAssigned?: WasteScheduleCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutCollectionsInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    zoneId?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedulesAssigned?: WasteScheduleUncheckedCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordUncheckedCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintUncheckedCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintUncheckedCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutCollectionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCollectionsInput, UserUncheckedCreateWithoutCollectionsInput>
  }

  export type WasteScheduleUpsertWithoutCollectionsInput = {
    update: XOR<WasteScheduleUpdateWithoutCollectionsInput, WasteScheduleUncheckedUpdateWithoutCollectionsInput>
    create: XOR<WasteScheduleCreateWithoutCollectionsInput, WasteScheduleUncheckedCreateWithoutCollectionsInput>
    where?: WasteScheduleWhereInput
  }

  export type WasteScheduleUpdateToOneWithWhereWithoutCollectionsInput = {
    where?: WasteScheduleWhereInput
    data: XOR<WasteScheduleUpdateWithoutCollectionsInput, WasteScheduleUncheckedUpdateWithoutCollectionsInput>
  }

  export type WasteScheduleUpdateWithoutCollectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneRequiredWithoutSchedulesNestedInput
    collector?: UserUpdateOneWithoutSchedulesAssignedNestedInput
  }

  export type WasteScheduleUncheckedUpdateWithoutCollectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    collectorId?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionPointUpsertWithoutCollectionsInput = {
    update: XOR<CollectionPointUpdateWithoutCollectionsInput, CollectionPointUncheckedUpdateWithoutCollectionsInput>
    create: XOR<CollectionPointCreateWithoutCollectionsInput, CollectionPointUncheckedCreateWithoutCollectionsInput>
    where?: CollectionPointWhereInput
  }

  export type CollectionPointUpdateToOneWithWhereWithoutCollectionsInput = {
    where?: CollectionPointWhereInput
    data: XOR<CollectionPointUpdateWithoutCollectionsInput, CollectionPointUncheckedUpdateWithoutCollectionsInput>
  }

  export type CollectionPointUpdateWithoutCollectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneRequiredWithoutCollectionPointsNestedInput
  }

  export type CollectionPointUncheckedUpdateWithoutCollectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    zoneId?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpsertWithoutCollectionsInput = {
    update: XOR<UserUpdateWithoutCollectionsInput, UserUncheckedUpdateWithoutCollectionsInput>
    create: XOR<UserCreateWithoutCollectionsInput, UserUncheckedCreateWithoutCollectionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutCollectionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutCollectionsInput, UserUncheckedUpdateWithoutCollectionsInput>
  }

  export type UserUpdateWithoutCollectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneWithoutUsersNestedInput
    schedulesAssigned?: WasteScheduleUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutCollectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedulesAssigned?: WasteScheduleUncheckedUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUncheckedUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUncheckedUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUncheckedUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type RecyclingRecordCreateWithoutRecyclingCenterInput = {
    id?: string
    wasteType: string
    quantity: number
    unit?: string
    notes?: string | null
    deliveredAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    collector: UserCreateNestedOneWithoutRecyclingRecordsInput
  }

  export type RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput = {
    id?: string
    wasteType: string
    quantity: number
    unit?: string
    collectorId: string
    notes?: string | null
    deliveredAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RecyclingRecordCreateOrConnectWithoutRecyclingCenterInput = {
    where: RecyclingRecordWhereUniqueInput
    create: XOR<RecyclingRecordCreateWithoutRecyclingCenterInput, RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput>
  }

  export type RecyclingRecordCreateManyRecyclingCenterInputEnvelope = {
    data: RecyclingRecordCreateManyRecyclingCenterInput | RecyclingRecordCreateManyRecyclingCenterInput[]
  }

  export type RecyclingRecordUpsertWithWhereUniqueWithoutRecyclingCenterInput = {
    where: RecyclingRecordWhereUniqueInput
    update: XOR<RecyclingRecordUpdateWithoutRecyclingCenterInput, RecyclingRecordUncheckedUpdateWithoutRecyclingCenterInput>
    create: XOR<RecyclingRecordCreateWithoutRecyclingCenterInput, RecyclingRecordUncheckedCreateWithoutRecyclingCenterInput>
  }

  export type RecyclingRecordUpdateWithWhereUniqueWithoutRecyclingCenterInput = {
    where: RecyclingRecordWhereUniqueInput
    data: XOR<RecyclingRecordUpdateWithoutRecyclingCenterInput, RecyclingRecordUncheckedUpdateWithoutRecyclingCenterInput>
  }

  export type RecyclingRecordUpdateManyWithWhereWithoutRecyclingCenterInput = {
    where: RecyclingRecordScalarWhereInput
    data: XOR<RecyclingRecordUpdateManyMutationInput, RecyclingRecordUncheckedUpdateManyWithoutRecyclingCenterInput>
  }

  export type RecyclingCenterCreateWithoutRecyclingRecordsInput = {
    id?: string
    name: string
    address?: string | null
    phone?: string | null
    email?: string | null
    wasteTypes: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RecyclingCenterUncheckedCreateWithoutRecyclingRecordsInput = {
    id?: string
    name: string
    address?: string | null
    phone?: string | null
    email?: string | null
    wasteTypes: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RecyclingCenterCreateOrConnectWithoutRecyclingRecordsInput = {
    where: RecyclingCenterWhereUniqueInput
    create: XOR<RecyclingCenterCreateWithoutRecyclingRecordsInput, RecyclingCenterUncheckedCreateWithoutRecyclingRecordsInput>
  }

  export type UserCreateWithoutRecyclingRecordsInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone?: ZoneCreateNestedOneWithoutUsersInput
    schedulesAssigned?: WasteScheduleCreateNestedManyWithoutCollectorInput
    collections?: CollectionCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutRecyclingRecordsInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    zoneId?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedulesAssigned?: WasteScheduleUncheckedCreateNestedManyWithoutCollectorInput
    collections?: CollectionUncheckedCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintUncheckedCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintUncheckedCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutRecyclingRecordsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRecyclingRecordsInput, UserUncheckedCreateWithoutRecyclingRecordsInput>
  }

  export type RecyclingCenterUpsertWithoutRecyclingRecordsInput = {
    update: XOR<RecyclingCenterUpdateWithoutRecyclingRecordsInput, RecyclingCenterUncheckedUpdateWithoutRecyclingRecordsInput>
    create: XOR<RecyclingCenterCreateWithoutRecyclingRecordsInput, RecyclingCenterUncheckedCreateWithoutRecyclingRecordsInput>
    where?: RecyclingCenterWhereInput
  }

  export type RecyclingCenterUpdateToOneWithWhereWithoutRecyclingRecordsInput = {
    where?: RecyclingCenterWhereInput
    data: XOR<RecyclingCenterUpdateWithoutRecyclingRecordsInput, RecyclingCenterUncheckedUpdateWithoutRecyclingRecordsInput>
  }

  export type RecyclingCenterUpdateWithoutRecyclingRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    wasteTypes?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecyclingCenterUncheckedUpdateWithoutRecyclingRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    wasteTypes?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpsertWithoutRecyclingRecordsInput = {
    update: XOR<UserUpdateWithoutRecyclingRecordsInput, UserUncheckedUpdateWithoutRecyclingRecordsInput>
    create: XOR<UserCreateWithoutRecyclingRecordsInput, UserUncheckedCreateWithoutRecyclingRecordsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutRecyclingRecordsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutRecyclingRecordsInput, UserUncheckedUpdateWithoutRecyclingRecordsInput>
  }

  export type UserUpdateWithoutRecyclingRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneWithoutUsersNestedInput
    schedulesAssigned?: WasteScheduleUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutRecyclingRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedulesAssigned?: WasteScheduleUncheckedUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUncheckedUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUncheckedUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUncheckedUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutComplaintsSubmittedInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone?: ZoneCreateNestedOneWithoutUsersInput
    schedulesAssigned?: WasteScheduleCreateNestedManyWithoutCollectorInput
    collections?: CollectionCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordCreateNestedManyWithoutCollectorInput
    complaintsAssigned?: ComplaintCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutComplaintsSubmittedInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    zoneId?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedulesAssigned?: WasteScheduleUncheckedCreateNestedManyWithoutCollectorInput
    collections?: CollectionUncheckedCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordUncheckedCreateNestedManyWithoutCollectorInput
    complaintsAssigned?: ComplaintUncheckedCreateNestedManyWithoutAssignedToInput
    activityLogs?: ActivityLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutComplaintsSubmittedInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutComplaintsSubmittedInput, UserUncheckedCreateWithoutComplaintsSubmittedInput>
  }

  export type ZoneCreateWithoutComplaintsInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserCreateNestedManyWithoutZoneInput
    collectionPoints?: CollectionPointCreateNestedManyWithoutZoneInput
    schedules?: WasteScheduleCreateNestedManyWithoutZoneInput
  }

  export type ZoneUncheckedCreateWithoutComplaintsInput = {
    id?: string
    name: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserUncheckedCreateNestedManyWithoutZoneInput
    collectionPoints?: CollectionPointUncheckedCreateNestedManyWithoutZoneInput
    schedules?: WasteScheduleUncheckedCreateNestedManyWithoutZoneInput
  }

  export type ZoneCreateOrConnectWithoutComplaintsInput = {
    where: ZoneWhereUniqueInput
    create: XOR<ZoneCreateWithoutComplaintsInput, ZoneUncheckedCreateWithoutComplaintsInput>
  }

  export type UserCreateWithoutComplaintsAssignedInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone?: ZoneCreateNestedOneWithoutUsersInput
    schedulesAssigned?: WasteScheduleCreateNestedManyWithoutCollectorInput
    collections?: CollectionCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintCreateNestedManyWithoutSubmitterInput
    activityLogs?: ActivityLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutComplaintsAssignedInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    zoneId?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedulesAssigned?: WasteScheduleUncheckedCreateNestedManyWithoutCollectorInput
    collections?: CollectionUncheckedCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordUncheckedCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintUncheckedCreateNestedManyWithoutSubmitterInput
    activityLogs?: ActivityLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutComplaintsAssignedInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutComplaintsAssignedInput, UserUncheckedCreateWithoutComplaintsAssignedInput>
  }

  export type UserUpsertWithoutComplaintsSubmittedInput = {
    update: XOR<UserUpdateWithoutComplaintsSubmittedInput, UserUncheckedUpdateWithoutComplaintsSubmittedInput>
    create: XOR<UserCreateWithoutComplaintsSubmittedInput, UserUncheckedCreateWithoutComplaintsSubmittedInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutComplaintsSubmittedInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutComplaintsSubmittedInput, UserUncheckedUpdateWithoutComplaintsSubmittedInput>
  }

  export type UserUpdateWithoutComplaintsSubmittedInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneWithoutUsersNestedInput
    schedulesAssigned?: WasteScheduleUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUpdateManyWithoutCollectorNestedInput
    complaintsAssigned?: ComplaintUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutComplaintsSubmittedInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedulesAssigned?: WasteScheduleUncheckedUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUncheckedUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUncheckedUpdateManyWithoutCollectorNestedInput
    complaintsAssigned?: ComplaintUncheckedUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ZoneUpsertWithoutComplaintsInput = {
    update: XOR<ZoneUpdateWithoutComplaintsInput, ZoneUncheckedUpdateWithoutComplaintsInput>
    create: XOR<ZoneCreateWithoutComplaintsInput, ZoneUncheckedCreateWithoutComplaintsInput>
    where?: ZoneWhereInput
  }

  export type ZoneUpdateToOneWithWhereWithoutComplaintsInput = {
    where?: ZoneWhereInput
    data: XOR<ZoneUpdateWithoutComplaintsInput, ZoneUncheckedUpdateWithoutComplaintsInput>
  }

  export type ZoneUpdateWithoutComplaintsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUpdateManyWithoutZoneNestedInput
    collectionPoints?: CollectionPointUpdateManyWithoutZoneNestedInput
    schedules?: WasteScheduleUpdateManyWithoutZoneNestedInput
  }

  export type ZoneUncheckedUpdateWithoutComplaintsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUncheckedUpdateManyWithoutZoneNestedInput
    collectionPoints?: CollectionPointUncheckedUpdateManyWithoutZoneNestedInput
    schedules?: WasteScheduleUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type UserUpsertWithoutComplaintsAssignedInput = {
    update: XOR<UserUpdateWithoutComplaintsAssignedInput, UserUncheckedUpdateWithoutComplaintsAssignedInput>
    create: XOR<UserCreateWithoutComplaintsAssignedInput, UserUncheckedCreateWithoutComplaintsAssignedInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutComplaintsAssignedInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutComplaintsAssignedInput, UserUncheckedUpdateWithoutComplaintsAssignedInput>
  }

  export type UserUpdateWithoutComplaintsAssignedInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneWithoutUsersNestedInput
    schedulesAssigned?: WasteScheduleUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUpdateManyWithoutSubmitterNestedInput
    activityLogs?: ActivityLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutComplaintsAssignedInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedulesAssigned?: WasteScheduleUncheckedUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUncheckedUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUncheckedUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUncheckedUpdateManyWithoutSubmitterNestedInput
    activityLogs?: ActivityLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutActivityLogsInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    zone?: ZoneCreateNestedOneWithoutUsersInput
    schedulesAssigned?: WasteScheduleCreateNestedManyWithoutCollectorInput
    collections?: CollectionCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintCreateNestedManyWithoutAssignedToInput
  }

  export type UserUncheckedCreateWithoutActivityLogsInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    zoneId?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    schedulesAssigned?: WasteScheduleUncheckedCreateNestedManyWithoutCollectorInput
    collections?: CollectionUncheckedCreateNestedManyWithoutCollectorInput
    recyclingRecords?: RecyclingRecordUncheckedCreateNestedManyWithoutCollectorInput
    complaintsSubmitted?: ComplaintUncheckedCreateNestedManyWithoutSubmitterInput
    complaintsAssigned?: ComplaintUncheckedCreateNestedManyWithoutAssignedToInput
  }

  export type UserCreateOrConnectWithoutActivityLogsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutActivityLogsInput, UserUncheckedCreateWithoutActivityLogsInput>
  }

  export type UserUpsertWithoutActivityLogsInput = {
    update: XOR<UserUpdateWithoutActivityLogsInput, UserUncheckedUpdateWithoutActivityLogsInput>
    create: XOR<UserCreateWithoutActivityLogsInput, UserUncheckedCreateWithoutActivityLogsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutActivityLogsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutActivityLogsInput, UserUncheckedUpdateWithoutActivityLogsInput>
  }

  export type UserUpdateWithoutActivityLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneWithoutUsersNestedInput
    schedulesAssigned?: WasteScheduleUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUpdateManyWithoutAssignedToNestedInput
  }

  export type UserUncheckedUpdateWithoutActivityLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedulesAssigned?: WasteScheduleUncheckedUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUncheckedUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUncheckedUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUncheckedUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUncheckedUpdateManyWithoutAssignedToNestedInput
  }

  export type WasteScheduleCreateManyCollectorInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    zoneId: string
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionCreateManyCollectorInput = {
    id?: string
    scheduleId?: string | null
    collectionPointId: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RecyclingRecordCreateManyCollectorInput = {
    id?: string
    wasteType: string
    quantity: number
    unit?: string
    recyclingCenterId: string
    notes?: string | null
    deliveredAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ComplaintCreateManySubmitterInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    zoneId?: string | null
    assignedToId?: string | null
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ComplaintCreateManyAssignedToInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    submitterId: string
    zoneId?: string | null
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ActivityLogCreateManyUserInput = {
    id?: string
    action: string
    entityType: string
    entityId?: string | null
    details?: string | null
    ipAddress?: string | null
    createdAt?: Date | string
  }

  export type WasteScheduleUpdateWithoutCollectorInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneRequiredWithoutSchedulesNestedInput
    collections?: CollectionUpdateManyWithoutScheduleNestedInput
  }

  export type WasteScheduleUncheckedUpdateWithoutCollectorInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collections?: CollectionUncheckedUpdateManyWithoutScheduleNestedInput
  }

  export type WasteScheduleUncheckedUpdateManyWithoutCollectorInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionUpdateWithoutCollectorInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule?: WasteScheduleUpdateOneWithoutCollectionsNestedInput
    collectionPoint?: CollectionPointUpdateOneRequiredWithoutCollectionsNestedInput
  }

  export type CollectionUncheckedUpdateWithoutCollectorInput = {
    id?: StringFieldUpdateOperationsInput | string
    scheduleId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionPointId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionUncheckedUpdateManyWithoutCollectorInput = {
    id?: StringFieldUpdateOperationsInput | string
    scheduleId?: NullableStringFieldUpdateOperationsInput | string | null
    collectionPointId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecyclingRecordUpdateWithoutCollectorInput = {
    id?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recyclingCenter?: RecyclingCenterUpdateOneRequiredWithoutRecyclingRecordsNestedInput
  }

  export type RecyclingRecordUncheckedUpdateWithoutCollectorInput = {
    id?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    recyclingCenterId?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecyclingRecordUncheckedUpdateManyWithoutCollectorInput = {
    id?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    recyclingCenterId?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ComplaintUpdateWithoutSubmitterInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneWithoutComplaintsNestedInput
    assignedTo?: UserUpdateOneWithoutComplaintsAssignedNestedInput
  }

  export type ComplaintUncheckedUpdateWithoutSubmitterInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ComplaintUncheckedUpdateManyWithoutSubmitterInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ComplaintUpdateWithoutAssignedToInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submitter?: UserUpdateOneRequiredWithoutComplaintsSubmittedNestedInput
    zone?: ZoneUpdateOneWithoutComplaintsNestedInput
  }

  export type ComplaintUncheckedUpdateWithoutAssignedToInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    submitterId?: StringFieldUpdateOperationsInput | string
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ComplaintUncheckedUpdateManyWithoutAssignedToInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    submitterId?: StringFieldUpdateOperationsInput | string
    zoneId?: NullableStringFieldUpdateOperationsInput | string | null
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyZoneInput = {
    id?: string
    email: string
    password: string
    name: string
    role?: string
    phone?: string | null
    address?: string | null
    isActive?: boolean
    avatarUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionPointCreateManyZoneInput = {
    id?: string
    name: string
    type?: string
    address: string
    latitude?: number | null
    longitude?: number | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WasteScheduleCreateManyZoneInput = {
    id?: string
    date: Date | string
    wasteType: string
    status?: string
    collectorId?: string | null
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ComplaintCreateManyZoneInput = {
    id?: string
    type: string
    location: string
    description: string
    imageUrl?: string | null
    status?: string
    priority?: string
    submitterId: string
    assignedToId?: string | null
    resolution?: string | null
    resolvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedulesAssigned?: WasteScheduleUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedulesAssigned?: WasteScheduleUncheckedUpdateManyWithoutCollectorNestedInput
    collections?: CollectionUncheckedUpdateManyWithoutCollectorNestedInput
    recyclingRecords?: RecyclingRecordUncheckedUpdateManyWithoutCollectorNestedInput
    complaintsSubmitted?: ComplaintUncheckedUpdateManyWithoutSubmitterNestedInput
    complaintsAssigned?: ComplaintUncheckedUpdateManyWithoutAssignedToNestedInput
    activityLogs?: ActivityLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateManyWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionPointUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collections?: CollectionUpdateManyWithoutCollectionPointNestedInput
  }

  export type CollectionPointUncheckedUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collections?: CollectionUncheckedUpdateManyWithoutCollectionPointNestedInput
  }

  export type CollectionPointUncheckedUpdateManyWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WasteScheduleUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collector?: UserUpdateOneWithoutSchedulesAssignedNestedInput
    collections?: CollectionUpdateManyWithoutScheduleNestedInput
  }

  export type WasteScheduleUncheckedUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    collectorId?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collections?: CollectionUncheckedUpdateManyWithoutScheduleNestedInput
  }

  export type WasteScheduleUncheckedUpdateManyWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    wasteType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    collectorId?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ComplaintUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submitter?: UserUpdateOneRequiredWithoutComplaintsSubmittedNestedInput
    assignedTo?: UserUpdateOneWithoutComplaintsAssignedNestedInput
  }

  export type ComplaintUncheckedUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    submitterId?: StringFieldUpdateOperationsInput | string
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ComplaintUncheckedUpdateManyWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    submitterId?: StringFieldUpdateOperationsInput | string
    assignedToId?: NullableStringFieldUpdateOperationsInput | string | null
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionCreateManyCollectionPointInput = {
    id?: string
    scheduleId?: string | null
    collectorId: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionUpdateWithoutCollectionPointInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    schedule?: WasteScheduleUpdateOneWithoutCollectionsNestedInput
    collector?: UserUpdateOneRequiredWithoutCollectionsNestedInput
  }

  export type CollectionUncheckedUpdateWithoutCollectionPointInput = {
    id?: StringFieldUpdateOperationsInput | string
    scheduleId?: NullableStringFieldUpdateOperationsInput | string | null
    collectorId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionUncheckedUpdateManyWithoutCollectionPointInput = {
    id?: StringFieldUpdateOperationsInput | string
    scheduleId?: NullableStringFieldUpdateOperationsInput | string | null
    collectorId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionCreateManyScheduleInput = {
    id?: string
    collectionPointId: string
    collectorId: string
    status?: string
    wasteType: string
    quantity?: number | null
    unit?: string
    remarks?: string | null
    collectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CollectionUpdateWithoutScheduleInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collectionPoint?: CollectionPointUpdateOneRequiredWithoutCollectionsNestedInput
    collector?: UserUpdateOneRequiredWithoutCollectionsNestedInput
  }

  export type CollectionUncheckedUpdateWithoutScheduleInput = {
    id?: StringFieldUpdateOperationsInput | string
    collectionPointId?: StringFieldUpdateOperationsInput | string
    collectorId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CollectionUncheckedUpdateManyWithoutScheduleInput = {
    id?: StringFieldUpdateOperationsInput | string
    collectionPointId?: StringFieldUpdateOperationsInput | string
    collectorId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: NullableFloatFieldUpdateOperationsInput | number | null
    unit?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    collectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecyclingRecordCreateManyRecyclingCenterInput = {
    id?: string
    wasteType: string
    quantity: number
    unit?: string
    collectorId: string
    notes?: string | null
    deliveredAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RecyclingRecordUpdateWithoutRecyclingCenterInput = {
    id?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collector?: UserUpdateOneRequiredWithoutRecyclingRecordsNestedInput
  }

  export type RecyclingRecordUncheckedUpdateWithoutRecyclingCenterInput = {
    id?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    collectorId?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecyclingRecordUncheckedUpdateManyWithoutRecyclingCenterInput = {
    id?: StringFieldUpdateOperationsInput | string
    wasteType?: StringFieldUpdateOperationsInput | string
    quantity?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    collectorId?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use UserCountOutputTypeDefaultArgs instead
     */
    export type UserCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ZoneCountOutputTypeDefaultArgs instead
     */
    export type ZoneCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ZoneCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CollectionPointCountOutputTypeDefaultArgs instead
     */
    export type CollectionPointCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CollectionPointCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WasteScheduleCountOutputTypeDefaultArgs instead
     */
    export type WasteScheduleCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WasteScheduleCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RecyclingCenterCountOutputTypeDefaultArgs instead
     */
    export type RecyclingCenterCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RecyclingCenterCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserDefaultArgs instead
     */
    export type UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ZoneDefaultArgs instead
     */
    export type ZoneArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ZoneDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CollectionPointDefaultArgs instead
     */
    export type CollectionPointArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CollectionPointDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WasteScheduleDefaultArgs instead
     */
    export type WasteScheduleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WasteScheduleDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CollectionDefaultArgs instead
     */
    export type CollectionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CollectionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RecyclingCenterDefaultArgs instead
     */
    export type RecyclingCenterArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RecyclingCenterDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RecyclingRecordDefaultArgs instead
     */
    export type RecyclingRecordArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RecyclingRecordDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ComplaintDefaultArgs instead
     */
    export type ComplaintArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ComplaintDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ActivityLogDefaultArgs instead
     */
    export type ActivityLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ActivityLogDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SystemSettingsDefaultArgs instead
     */
    export type SystemSettingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SystemSettingsDefaultArgs<ExtArgs>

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