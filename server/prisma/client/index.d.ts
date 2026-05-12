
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
 * Model City
 * 
 */
export type City = $Result.DefaultSelection<Prisma.$CityPayload>
/**
 * Model Party
 * 
 */
export type Party = $Result.DefaultSelection<Prisma.$PartyPayload>
/**
 * Model Item
 * 
 */
export type Item = $Result.DefaultSelection<Prisma.$ItemPayload>
/**
 * Model SubItem
 * 
 */
export type SubItem = $Result.DefaultSelection<Prisma.$SubItemPayload>
/**
 * Model GeneralRate
 * 
 */
export type GeneralRate = $Result.DefaultSelection<Prisma.$GeneralRatePayload>
/**
 * Model RateHistory
 * 
 */
export type RateHistory = $Result.DefaultSelection<Prisma.$RateHistoryPayload>
/**
 * Model Voucher
 * 
 */
export type Voucher = $Result.DefaultSelection<Prisma.$VoucherPayload>
/**
 * Model Bilty
 * 
 */
export type Bilty = $Result.DefaultSelection<Prisma.$BiltyPayload>
/**
 * Model CashRecovery
 * 
 */
export type CashRecovery = $Result.DefaultSelection<Prisma.$CashRecoveryPayload>
/**
 * Model CashPayment
 * 
 */
export type CashPayment = $Result.DefaultSelection<Prisma.$CashPaymentPayload>
/**
 * Model BackupLog
 * 
 */
export type BackupLog = $Result.DefaultSelection<Prisma.$BackupLogPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>
/**
 * Model Expense
 * 
 */
export type Expense = $Result.DefaultSelection<Prisma.$ExpensePayload>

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
   * `prisma.city`: Exposes CRUD operations for the **City** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Cities
    * const cities = await prisma.city.findMany()
    * ```
    */
  get city(): Prisma.CityDelegate<ExtArgs>;

  /**
   * `prisma.party`: Exposes CRUD operations for the **Party** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Parties
    * const parties = await prisma.party.findMany()
    * ```
    */
  get party(): Prisma.PartyDelegate<ExtArgs>;

  /**
   * `prisma.item`: Exposes CRUD operations for the **Item** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Items
    * const items = await prisma.item.findMany()
    * ```
    */
  get item(): Prisma.ItemDelegate<ExtArgs>;

  /**
   * `prisma.subItem`: Exposes CRUD operations for the **SubItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SubItems
    * const subItems = await prisma.subItem.findMany()
    * ```
    */
  get subItem(): Prisma.SubItemDelegate<ExtArgs>;

  /**
   * `prisma.generalRate`: Exposes CRUD operations for the **GeneralRate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GeneralRates
    * const generalRates = await prisma.generalRate.findMany()
    * ```
    */
  get generalRate(): Prisma.GeneralRateDelegate<ExtArgs>;

  /**
   * `prisma.rateHistory`: Exposes CRUD operations for the **RateHistory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RateHistories
    * const rateHistories = await prisma.rateHistory.findMany()
    * ```
    */
  get rateHistory(): Prisma.RateHistoryDelegate<ExtArgs>;

  /**
   * `prisma.voucher`: Exposes CRUD operations for the **Voucher** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Vouchers
    * const vouchers = await prisma.voucher.findMany()
    * ```
    */
  get voucher(): Prisma.VoucherDelegate<ExtArgs>;

  /**
   * `prisma.bilty`: Exposes CRUD operations for the **Bilty** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Bilties
    * const bilties = await prisma.bilty.findMany()
    * ```
    */
  get bilty(): Prisma.BiltyDelegate<ExtArgs>;

  /**
   * `prisma.cashRecovery`: Exposes CRUD operations for the **CashRecovery** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CashRecoveries
    * const cashRecoveries = await prisma.cashRecovery.findMany()
    * ```
    */
  get cashRecovery(): Prisma.CashRecoveryDelegate<ExtArgs>;

  /**
   * `prisma.cashPayment`: Exposes CRUD operations for the **CashPayment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CashPayments
    * const cashPayments = await prisma.cashPayment.findMany()
    * ```
    */
  get cashPayment(): Prisma.CashPaymentDelegate<ExtArgs>;

  /**
   * `prisma.backupLog`: Exposes CRUD operations for the **BackupLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BackupLogs
    * const backupLogs = await prisma.backupLog.findMany()
    * ```
    */
  get backupLog(): Prisma.BackupLogDelegate<ExtArgs>;

  /**
   * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditLogs
    * const auditLogs = await prisma.auditLog.findMany()
    * ```
    */
  get auditLog(): Prisma.AuditLogDelegate<ExtArgs>;

  /**
   * `prisma.expense`: Exposes CRUD operations for the **Expense** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Expenses
    * const expenses = await prisma.expense.findMany()
    * ```
    */
  get expense(): Prisma.ExpenseDelegate<ExtArgs>;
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
    City: 'City',
    Party: 'Party',
    Item: 'Item',
    SubItem: 'SubItem',
    GeneralRate: 'GeneralRate',
    RateHistory: 'RateHistory',
    Voucher: 'Voucher',
    Bilty: 'Bilty',
    CashRecovery: 'CashRecovery',
    CashPayment: 'CashPayment',
    BackupLog: 'BackupLog',
    AuditLog: 'AuditLog',
    Expense: 'Expense'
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
      modelProps: "user" | "city" | "party" | "item" | "subItem" | "generalRate" | "rateHistory" | "voucher" | "bilty" | "cashRecovery" | "cashPayment" | "backupLog" | "auditLog" | "expense"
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
      City: {
        payload: Prisma.$CityPayload<ExtArgs>
        fields: Prisma.CityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          findFirst: {
            args: Prisma.CityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          findMany: {
            args: Prisma.CityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>[]
          }
          create: {
            args: Prisma.CityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          createMany: {
            args: Prisma.CityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>[]
          }
          delete: {
            args: Prisma.CityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          update: {
            args: Prisma.CityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          deleteMany: {
            args: Prisma.CityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CityPayload>
          }
          aggregate: {
            args: Prisma.CityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCity>
          }
          groupBy: {
            args: Prisma.CityGroupByArgs<ExtArgs>
            result: $Utils.Optional<CityGroupByOutputType>[]
          }
          count: {
            args: Prisma.CityCountArgs<ExtArgs>
            result: $Utils.Optional<CityCountAggregateOutputType> | number
          }
        }
      }
      Party: {
        payload: Prisma.$PartyPayload<ExtArgs>
        fields: Prisma.PartyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PartyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PartyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartyPayload>
          }
          findFirst: {
            args: Prisma.PartyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PartyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartyPayload>
          }
          findMany: {
            args: Prisma.PartyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartyPayload>[]
          }
          create: {
            args: Prisma.PartyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartyPayload>
          }
          createMany: {
            args: Prisma.PartyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PartyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartyPayload>[]
          }
          delete: {
            args: Prisma.PartyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartyPayload>
          }
          update: {
            args: Prisma.PartyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartyPayload>
          }
          deleteMany: {
            args: Prisma.PartyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PartyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PartyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartyPayload>
          }
          aggregate: {
            args: Prisma.PartyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateParty>
          }
          groupBy: {
            args: Prisma.PartyGroupByArgs<ExtArgs>
            result: $Utils.Optional<PartyGroupByOutputType>[]
          }
          count: {
            args: Prisma.PartyCountArgs<ExtArgs>
            result: $Utils.Optional<PartyCountAggregateOutputType> | number
          }
        }
      }
      Item: {
        payload: Prisma.$ItemPayload<ExtArgs>
        fields: Prisma.ItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          findFirst: {
            args: Prisma.ItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          findMany: {
            args: Prisma.ItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>[]
          }
          create: {
            args: Prisma.ItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          createMany: {
            args: Prisma.ItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>[]
          }
          delete: {
            args: Prisma.ItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          update: {
            args: Prisma.ItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          deleteMany: {
            args: Prisma.ItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          aggregate: {
            args: Prisma.ItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateItem>
          }
          groupBy: {
            args: Prisma.ItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<ItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.ItemCountArgs<ExtArgs>
            result: $Utils.Optional<ItemCountAggregateOutputType> | number
          }
        }
      }
      SubItem: {
        payload: Prisma.$SubItemPayload<ExtArgs>
        fields: Prisma.SubItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SubItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SubItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubItemPayload>
          }
          findFirst: {
            args: Prisma.SubItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SubItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubItemPayload>
          }
          findMany: {
            args: Prisma.SubItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubItemPayload>[]
          }
          create: {
            args: Prisma.SubItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubItemPayload>
          }
          createMany: {
            args: Prisma.SubItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SubItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubItemPayload>[]
          }
          delete: {
            args: Prisma.SubItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubItemPayload>
          }
          update: {
            args: Prisma.SubItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubItemPayload>
          }
          deleteMany: {
            args: Prisma.SubItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SubItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SubItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubItemPayload>
          }
          aggregate: {
            args: Prisma.SubItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSubItem>
          }
          groupBy: {
            args: Prisma.SubItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<SubItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.SubItemCountArgs<ExtArgs>
            result: $Utils.Optional<SubItemCountAggregateOutputType> | number
          }
        }
      }
      GeneralRate: {
        payload: Prisma.$GeneralRatePayload<ExtArgs>
        fields: Prisma.GeneralRateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GeneralRateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralRatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GeneralRateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralRatePayload>
          }
          findFirst: {
            args: Prisma.GeneralRateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralRatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GeneralRateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralRatePayload>
          }
          findMany: {
            args: Prisma.GeneralRateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralRatePayload>[]
          }
          create: {
            args: Prisma.GeneralRateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralRatePayload>
          }
          createMany: {
            args: Prisma.GeneralRateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GeneralRateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralRatePayload>[]
          }
          delete: {
            args: Prisma.GeneralRateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralRatePayload>
          }
          update: {
            args: Prisma.GeneralRateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralRatePayload>
          }
          deleteMany: {
            args: Prisma.GeneralRateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GeneralRateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.GeneralRateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralRatePayload>
          }
          aggregate: {
            args: Prisma.GeneralRateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGeneralRate>
          }
          groupBy: {
            args: Prisma.GeneralRateGroupByArgs<ExtArgs>
            result: $Utils.Optional<GeneralRateGroupByOutputType>[]
          }
          count: {
            args: Prisma.GeneralRateCountArgs<ExtArgs>
            result: $Utils.Optional<GeneralRateCountAggregateOutputType> | number
          }
        }
      }
      RateHistory: {
        payload: Prisma.$RateHistoryPayload<ExtArgs>
        fields: Prisma.RateHistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RateHistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateHistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RateHistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateHistoryPayload>
          }
          findFirst: {
            args: Prisma.RateHistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateHistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RateHistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateHistoryPayload>
          }
          findMany: {
            args: Prisma.RateHistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateHistoryPayload>[]
          }
          create: {
            args: Prisma.RateHistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateHistoryPayload>
          }
          createMany: {
            args: Prisma.RateHistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RateHistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateHistoryPayload>[]
          }
          delete: {
            args: Prisma.RateHistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateHistoryPayload>
          }
          update: {
            args: Prisma.RateHistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateHistoryPayload>
          }
          deleteMany: {
            args: Prisma.RateHistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RateHistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RateHistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RateHistoryPayload>
          }
          aggregate: {
            args: Prisma.RateHistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRateHistory>
          }
          groupBy: {
            args: Prisma.RateHistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<RateHistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.RateHistoryCountArgs<ExtArgs>
            result: $Utils.Optional<RateHistoryCountAggregateOutputType> | number
          }
        }
      }
      Voucher: {
        payload: Prisma.$VoucherPayload<ExtArgs>
        fields: Prisma.VoucherFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VoucherFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoucherPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VoucherFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoucherPayload>
          }
          findFirst: {
            args: Prisma.VoucherFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoucherPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VoucherFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoucherPayload>
          }
          findMany: {
            args: Prisma.VoucherFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoucherPayload>[]
          }
          create: {
            args: Prisma.VoucherCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoucherPayload>
          }
          createMany: {
            args: Prisma.VoucherCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VoucherCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoucherPayload>[]
          }
          delete: {
            args: Prisma.VoucherDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoucherPayload>
          }
          update: {
            args: Prisma.VoucherUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoucherPayload>
          }
          deleteMany: {
            args: Prisma.VoucherDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VoucherUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.VoucherUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoucherPayload>
          }
          aggregate: {
            args: Prisma.VoucherAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVoucher>
          }
          groupBy: {
            args: Prisma.VoucherGroupByArgs<ExtArgs>
            result: $Utils.Optional<VoucherGroupByOutputType>[]
          }
          count: {
            args: Prisma.VoucherCountArgs<ExtArgs>
            result: $Utils.Optional<VoucherCountAggregateOutputType> | number
          }
        }
      }
      Bilty: {
        payload: Prisma.$BiltyPayload<ExtArgs>
        fields: Prisma.BiltyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BiltyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BiltyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BiltyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BiltyPayload>
          }
          findFirst: {
            args: Prisma.BiltyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BiltyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BiltyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BiltyPayload>
          }
          findMany: {
            args: Prisma.BiltyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BiltyPayload>[]
          }
          create: {
            args: Prisma.BiltyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BiltyPayload>
          }
          createMany: {
            args: Prisma.BiltyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BiltyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BiltyPayload>[]
          }
          delete: {
            args: Prisma.BiltyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BiltyPayload>
          }
          update: {
            args: Prisma.BiltyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BiltyPayload>
          }
          deleteMany: {
            args: Prisma.BiltyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BiltyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BiltyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BiltyPayload>
          }
          aggregate: {
            args: Prisma.BiltyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBilty>
          }
          groupBy: {
            args: Prisma.BiltyGroupByArgs<ExtArgs>
            result: $Utils.Optional<BiltyGroupByOutputType>[]
          }
          count: {
            args: Prisma.BiltyCountArgs<ExtArgs>
            result: $Utils.Optional<BiltyCountAggregateOutputType> | number
          }
        }
      }
      CashRecovery: {
        payload: Prisma.$CashRecoveryPayload<ExtArgs>
        fields: Prisma.CashRecoveryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CashRecoveryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashRecoveryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CashRecoveryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashRecoveryPayload>
          }
          findFirst: {
            args: Prisma.CashRecoveryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashRecoveryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CashRecoveryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashRecoveryPayload>
          }
          findMany: {
            args: Prisma.CashRecoveryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashRecoveryPayload>[]
          }
          create: {
            args: Prisma.CashRecoveryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashRecoveryPayload>
          }
          createMany: {
            args: Prisma.CashRecoveryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CashRecoveryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashRecoveryPayload>[]
          }
          delete: {
            args: Prisma.CashRecoveryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashRecoveryPayload>
          }
          update: {
            args: Prisma.CashRecoveryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashRecoveryPayload>
          }
          deleteMany: {
            args: Prisma.CashRecoveryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CashRecoveryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CashRecoveryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashRecoveryPayload>
          }
          aggregate: {
            args: Prisma.CashRecoveryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCashRecovery>
          }
          groupBy: {
            args: Prisma.CashRecoveryGroupByArgs<ExtArgs>
            result: $Utils.Optional<CashRecoveryGroupByOutputType>[]
          }
          count: {
            args: Prisma.CashRecoveryCountArgs<ExtArgs>
            result: $Utils.Optional<CashRecoveryCountAggregateOutputType> | number
          }
        }
      }
      CashPayment: {
        payload: Prisma.$CashPaymentPayload<ExtArgs>
        fields: Prisma.CashPaymentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CashPaymentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashPaymentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CashPaymentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashPaymentPayload>
          }
          findFirst: {
            args: Prisma.CashPaymentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashPaymentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CashPaymentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashPaymentPayload>
          }
          findMany: {
            args: Prisma.CashPaymentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashPaymentPayload>[]
          }
          create: {
            args: Prisma.CashPaymentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashPaymentPayload>
          }
          createMany: {
            args: Prisma.CashPaymentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CashPaymentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashPaymentPayload>[]
          }
          delete: {
            args: Prisma.CashPaymentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashPaymentPayload>
          }
          update: {
            args: Prisma.CashPaymentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashPaymentPayload>
          }
          deleteMany: {
            args: Prisma.CashPaymentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CashPaymentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CashPaymentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CashPaymentPayload>
          }
          aggregate: {
            args: Prisma.CashPaymentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCashPayment>
          }
          groupBy: {
            args: Prisma.CashPaymentGroupByArgs<ExtArgs>
            result: $Utils.Optional<CashPaymentGroupByOutputType>[]
          }
          count: {
            args: Prisma.CashPaymentCountArgs<ExtArgs>
            result: $Utils.Optional<CashPaymentCountAggregateOutputType> | number
          }
        }
      }
      BackupLog: {
        payload: Prisma.$BackupLogPayload<ExtArgs>
        fields: Prisma.BackupLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BackupLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BackupLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BackupLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BackupLogPayload>
          }
          findFirst: {
            args: Prisma.BackupLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BackupLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BackupLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BackupLogPayload>
          }
          findMany: {
            args: Prisma.BackupLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BackupLogPayload>[]
          }
          create: {
            args: Prisma.BackupLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BackupLogPayload>
          }
          createMany: {
            args: Prisma.BackupLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BackupLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BackupLogPayload>[]
          }
          delete: {
            args: Prisma.BackupLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BackupLogPayload>
          }
          update: {
            args: Prisma.BackupLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BackupLogPayload>
          }
          deleteMany: {
            args: Prisma.BackupLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BackupLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BackupLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BackupLogPayload>
          }
          aggregate: {
            args: Prisma.BackupLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBackupLog>
          }
          groupBy: {
            args: Prisma.BackupLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<BackupLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.BackupLogCountArgs<ExtArgs>
            result: $Utils.Optional<BackupLogCountAggregateOutputType> | number
          }
        }
      }
      AuditLog: {
        payload: Prisma.$AuditLogPayload<ExtArgs>
        fields: Prisma.AuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findMany: {
            args: Prisma.AuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          create: {
            args: Prisma.AuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          createMany: {
            args: Prisma.AuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          delete: {
            args: Prisma.AuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          update: {
            args: Prisma.AuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditLog>
          }
          groupBy: {
            args: Prisma.AuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuditLogCountAggregateOutputType> | number
          }
        }
      }
      Expense: {
        payload: Prisma.$ExpensePayload<ExtArgs>
        fields: Prisma.ExpenseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExpenseFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExpensePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExpenseFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExpensePayload>
          }
          findFirst: {
            args: Prisma.ExpenseFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExpensePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExpenseFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExpensePayload>
          }
          findMany: {
            args: Prisma.ExpenseFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExpensePayload>[]
          }
          create: {
            args: Prisma.ExpenseCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExpensePayload>
          }
          createMany: {
            args: Prisma.ExpenseCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExpenseCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExpensePayload>[]
          }
          delete: {
            args: Prisma.ExpenseDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExpensePayload>
          }
          update: {
            args: Prisma.ExpenseUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExpensePayload>
          }
          deleteMany: {
            args: Prisma.ExpenseDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExpenseUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ExpenseUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExpensePayload>
          }
          aggregate: {
            args: Prisma.ExpenseAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExpense>
          }
          groupBy: {
            args: Prisma.ExpenseGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExpenseGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExpenseCountArgs<ExtArgs>
            result: $Utils.Optional<ExpenseCountAggregateOutputType> | number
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
   * Count Type CityCountOutputType
   */

  export type CityCountOutputType = {
    generalRates: number
    vouchers: number
    bilties: number
    parties: number
  }

  export type CityCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    generalRates?: boolean | CityCountOutputTypeCountGeneralRatesArgs
    vouchers?: boolean | CityCountOutputTypeCountVouchersArgs
    bilties?: boolean | CityCountOutputTypeCountBiltiesArgs
    parties?: boolean | CityCountOutputTypeCountPartiesArgs
  }

  // Custom InputTypes
  /**
   * CityCountOutputType without action
   */
  export type CityCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CityCountOutputType
     */
    select?: CityCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CityCountOutputType without action
   */
  export type CityCountOutputTypeCountGeneralRatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GeneralRateWhereInput
  }

  /**
   * CityCountOutputType without action
   */
  export type CityCountOutputTypeCountVouchersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoucherWhereInput
  }

  /**
   * CityCountOutputType without action
   */
  export type CityCountOutputTypeCountBiltiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BiltyWhereInput
  }

  /**
   * CityCountOutputType without action
   */
  export type CityCountOutputTypeCountPartiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartyWhereInput
  }


  /**
   * Count Type PartyCountOutputType
   */

  export type PartyCountOutputType = {
    bilties: number
  }

  export type PartyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bilties?: boolean | PartyCountOutputTypeCountBiltiesArgs
  }

  // Custom InputTypes
  /**
   * PartyCountOutputType without action
   */
  export type PartyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PartyCountOutputType
     */
    select?: PartyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PartyCountOutputType without action
   */
  export type PartyCountOutputTypeCountBiltiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BiltyWhereInput
  }


  /**
   * Count Type ItemCountOutputType
   */

  export type ItemCountOutputType = {
    generalRates: number
    bilties: number
    rateHistory: number
    parties: number
    subItems: number
  }

  export type ItemCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    generalRates?: boolean | ItemCountOutputTypeCountGeneralRatesArgs
    bilties?: boolean | ItemCountOutputTypeCountBiltiesArgs
    rateHistory?: boolean | ItemCountOutputTypeCountRateHistoryArgs
    parties?: boolean | ItemCountOutputTypeCountPartiesArgs
    subItems?: boolean | ItemCountOutputTypeCountSubItemsArgs
  }

  // Custom InputTypes
  /**
   * ItemCountOutputType without action
   */
  export type ItemCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemCountOutputType
     */
    select?: ItemCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ItemCountOutputType without action
   */
  export type ItemCountOutputTypeCountGeneralRatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GeneralRateWhereInput
  }

  /**
   * ItemCountOutputType without action
   */
  export type ItemCountOutputTypeCountBiltiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BiltyWhereInput
  }

  /**
   * ItemCountOutputType without action
   */
  export type ItemCountOutputTypeCountRateHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RateHistoryWhereInput
  }

  /**
   * ItemCountOutputType without action
   */
  export type ItemCountOutputTypeCountPartiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartyWhereInput
  }

  /**
   * ItemCountOutputType without action
   */
  export type ItemCountOutputTypeCountSubItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubItemWhereInput
  }


  /**
   * Count Type SubItemCountOutputType
   */

  export type SubItemCountOutputType = {
    parties: number
    generalRates: number
  }

  export type SubItemCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parties?: boolean | SubItemCountOutputTypeCountPartiesArgs
    generalRates?: boolean | SubItemCountOutputTypeCountGeneralRatesArgs
  }

  // Custom InputTypes
  /**
   * SubItemCountOutputType without action
   */
  export type SubItemCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItemCountOutputType
     */
    select?: SubItemCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SubItemCountOutputType without action
   */
  export type SubItemCountOutputTypeCountPartiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartyWhereInput
  }

  /**
   * SubItemCountOutputType without action
   */
  export type SubItemCountOutputTypeCountGeneralRatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GeneralRateWhereInput
  }


  /**
   * Count Type VoucherCountOutputType
   */

  export type VoucherCountOutputType = {
    bilties: number
  }

  export type VoucherCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bilties?: boolean | VoucherCountOutputTypeCountBiltiesArgs
  }

  // Custom InputTypes
  /**
   * VoucherCountOutputType without action
   */
  export type VoucherCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoucherCountOutputType
     */
    select?: VoucherCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VoucherCountOutputType without action
   */
  export type VoucherCountOutputTypeCountBiltiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BiltyWhereInput
  }


  /**
   * Count Type CashRecoveryCountOutputType
   */

  export type CashRecoveryCountOutputType = {
    payments: number
  }

  export type CashRecoveryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payments?: boolean | CashRecoveryCountOutputTypeCountPaymentsArgs
  }

  // Custom InputTypes
  /**
   * CashRecoveryCountOutputType without action
   */
  export type CashRecoveryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecoveryCountOutputType
     */
    select?: CashRecoveryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CashRecoveryCountOutputType without action
   */
  export type CashRecoveryCountOutputTypeCountPaymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashPaymentWhereInput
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
    username: string | null
    passwordHash: string | null
    role: string | null
    createdAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    username: string | null
    passwordHash: string | null
    role: string | null
    createdAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    username: number
    passwordHash: number
    role: number
    createdAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    username?: true
    passwordHash?: true
    role?: true
    createdAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    username?: true
    passwordHash?: true
    role?: true
    createdAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    username?: true
    passwordHash?: true
    role?: true
    createdAt?: true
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
    username: string
    passwordHash: string
    role: string
    createdAt: Date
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
    username?: boolean
    passwordHash?: boolean
    role?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    passwordHash?: boolean
    role?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    username?: boolean
    passwordHash?: boolean
    role?: boolean
    createdAt?: boolean
  }


  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      username: string
      passwordHash: string
      role: string
      createdAt: Date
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
    readonly username: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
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
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
  }


  /**
   * Model City
   */

  export type AggregateCity = {
    _count: CityCountAggregateOutputType | null
    _avg: CityAvgAggregateOutputType | null
    _sum: CitySumAggregateOutputType | null
    _min: CityMinAggregateOutputType | null
    _max: CityMaxAggregateOutputType | null
  }

  export type CityAvgAggregateOutputType = {
    id: number | null
    deliveryChargePercent: number | null
  }

  export type CitySumAggregateOutputType = {
    id: number | null
    deliveryChargePercent: number | null
  }

  export type CityMinAggregateOutputType = {
    id: number | null
    name: string | null
    isActive: boolean | null
    deliveryChargeType: string | null
    deliveryChargePercent: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CityMaxAggregateOutputType = {
    id: number | null
    name: string | null
    isActive: boolean | null
    deliveryChargeType: string | null
    deliveryChargePercent: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CityCountAggregateOutputType = {
    id: number
    name: number
    isActive: number
    deliveryChargeType: number
    deliveryChargePercent: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CityAvgAggregateInputType = {
    id?: true
    deliveryChargePercent?: true
  }

  export type CitySumAggregateInputType = {
    id?: true
    deliveryChargePercent?: true
  }

  export type CityMinAggregateInputType = {
    id?: true
    name?: true
    isActive?: true
    deliveryChargeType?: true
    deliveryChargePercent?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CityMaxAggregateInputType = {
    id?: true
    name?: true
    isActive?: true
    deliveryChargeType?: true
    deliveryChargePercent?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CityCountAggregateInputType = {
    id?: true
    name?: true
    isActive?: true
    deliveryChargeType?: true
    deliveryChargePercent?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which City to aggregate.
     */
    where?: CityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cities to fetch.
     */
    orderBy?: CityOrderByWithRelationInput | CityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Cities
    **/
    _count?: true | CityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CityAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CitySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CityMaxAggregateInputType
  }

  export type GetCityAggregateType<T extends CityAggregateArgs> = {
        [P in keyof T & keyof AggregateCity]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCity[P]>
      : GetScalarType<T[P], AggregateCity[P]>
  }




  export type CityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CityWhereInput
    orderBy?: CityOrderByWithAggregationInput | CityOrderByWithAggregationInput[]
    by: CityScalarFieldEnum[] | CityScalarFieldEnum
    having?: CityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CityCountAggregateInputType | true
    _avg?: CityAvgAggregateInputType
    _sum?: CitySumAggregateInputType
    _min?: CityMinAggregateInputType
    _max?: CityMaxAggregateInputType
  }

  export type CityGroupByOutputType = {
    id: number
    name: string
    isActive: boolean
    deliveryChargeType: string
    deliveryChargePercent: number
    createdAt: Date
    updatedAt: Date
    _count: CityCountAggregateOutputType | null
    _avg: CityAvgAggregateOutputType | null
    _sum: CitySumAggregateOutputType | null
    _min: CityMinAggregateOutputType | null
    _max: CityMaxAggregateOutputType | null
  }

  type GetCityGroupByPayload<T extends CityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CityGroupByOutputType[P]>
            : GetScalarType<T[P], CityGroupByOutputType[P]>
        }
      >
    >


  export type CitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    isActive?: boolean
    deliveryChargeType?: boolean
    deliveryChargePercent?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    generalRates?: boolean | City$generalRatesArgs<ExtArgs>
    vouchers?: boolean | City$vouchersArgs<ExtArgs>
    bilties?: boolean | City$biltiesArgs<ExtArgs>
    parties?: boolean | City$partiesArgs<ExtArgs>
    _count?: boolean | CityCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["city"]>

  export type CitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    isActive?: boolean
    deliveryChargeType?: boolean
    deliveryChargePercent?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["city"]>

  export type CitySelectScalar = {
    id?: boolean
    name?: boolean
    isActive?: boolean
    deliveryChargeType?: boolean
    deliveryChargePercent?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    generalRates?: boolean | City$generalRatesArgs<ExtArgs>
    vouchers?: boolean | City$vouchersArgs<ExtArgs>
    bilties?: boolean | City$biltiesArgs<ExtArgs>
    parties?: boolean | City$partiesArgs<ExtArgs>
    _count?: boolean | CityCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "City"
    objects: {
      generalRates: Prisma.$GeneralRatePayload<ExtArgs>[]
      vouchers: Prisma.$VoucherPayload<ExtArgs>[]
      bilties: Prisma.$BiltyPayload<ExtArgs>[]
      parties: Prisma.$PartyPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      isActive: boolean
      deliveryChargeType: string
      deliveryChargePercent: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["city"]>
    composites: {}
  }

  type CityGetPayload<S extends boolean | null | undefined | CityDefaultArgs> = $Result.GetResult<Prisma.$CityPayload, S>

  type CityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CityFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CityCountAggregateInputType | true
    }

  export interface CityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['City'], meta: { name: 'City' } }
    /**
     * Find zero or one City that matches the filter.
     * @param {CityFindUniqueArgs} args - Arguments to find a City
     * @example
     * // Get one City
     * const city = await prisma.city.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CityFindUniqueArgs>(args: SelectSubset<T, CityFindUniqueArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one City that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CityFindUniqueOrThrowArgs} args - Arguments to find a City
     * @example
     * // Get one City
     * const city = await prisma.city.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CityFindUniqueOrThrowArgs>(args: SelectSubset<T, CityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first City that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityFindFirstArgs} args - Arguments to find a City
     * @example
     * // Get one City
     * const city = await prisma.city.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CityFindFirstArgs>(args?: SelectSubset<T, CityFindFirstArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first City that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityFindFirstOrThrowArgs} args - Arguments to find a City
     * @example
     * // Get one City
     * const city = await prisma.city.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CityFindFirstOrThrowArgs>(args?: SelectSubset<T, CityFindFirstOrThrowArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Cities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Cities
     * const cities = await prisma.city.findMany()
     * 
     * // Get first 10 Cities
     * const cities = await prisma.city.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cityWithIdOnly = await prisma.city.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CityFindManyArgs>(args?: SelectSubset<T, CityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a City.
     * @param {CityCreateArgs} args - Arguments to create a City.
     * @example
     * // Create one City
     * const City = await prisma.city.create({
     *   data: {
     *     // ... data to create a City
     *   }
     * })
     * 
     */
    create<T extends CityCreateArgs>(args: SelectSubset<T, CityCreateArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Cities.
     * @param {CityCreateManyArgs} args - Arguments to create many Cities.
     * @example
     * // Create many Cities
     * const city = await prisma.city.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CityCreateManyArgs>(args?: SelectSubset<T, CityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Cities and returns the data saved in the database.
     * @param {CityCreateManyAndReturnArgs} args - Arguments to create many Cities.
     * @example
     * // Create many Cities
     * const city = await prisma.city.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Cities and only return the `id`
     * const cityWithIdOnly = await prisma.city.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CityCreateManyAndReturnArgs>(args?: SelectSubset<T, CityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a City.
     * @param {CityDeleteArgs} args - Arguments to delete one City.
     * @example
     * // Delete one City
     * const City = await prisma.city.delete({
     *   where: {
     *     // ... filter to delete one City
     *   }
     * })
     * 
     */
    delete<T extends CityDeleteArgs>(args: SelectSubset<T, CityDeleteArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one City.
     * @param {CityUpdateArgs} args - Arguments to update one City.
     * @example
     * // Update one City
     * const city = await prisma.city.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CityUpdateArgs>(args: SelectSubset<T, CityUpdateArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Cities.
     * @param {CityDeleteManyArgs} args - Arguments to filter Cities to delete.
     * @example
     * // Delete a few Cities
     * const { count } = await prisma.city.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CityDeleteManyArgs>(args?: SelectSubset<T, CityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Cities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Cities
     * const city = await prisma.city.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CityUpdateManyArgs>(args: SelectSubset<T, CityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one City.
     * @param {CityUpsertArgs} args - Arguments to update or create a City.
     * @example
     * // Update or create a City
     * const city = await prisma.city.upsert({
     *   create: {
     *     // ... data to create a City
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the City we want to update
     *   }
     * })
     */
    upsert<T extends CityUpsertArgs>(args: SelectSubset<T, CityUpsertArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Cities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityCountArgs} args - Arguments to filter Cities to count.
     * @example
     * // Count the number of Cities
     * const count = await prisma.city.count({
     *   where: {
     *     // ... the filter for the Cities we want to count
     *   }
     * })
    **/
    count<T extends CityCountArgs>(
      args?: Subset<T, CityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a City.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CityAggregateArgs>(args: Subset<T, CityAggregateArgs>): Prisma.PrismaPromise<GetCityAggregateType<T>>

    /**
     * Group by City.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CityGroupByArgs} args - Group by arguments.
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
      T extends CityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CityGroupByArgs['orderBy'] }
        : { orderBy?: CityGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the City model
   */
  readonly fields: CityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for City.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    generalRates<T extends City$generalRatesArgs<ExtArgs> = {}>(args?: Subset<T, City$generalRatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "findMany"> | Null>
    vouchers<T extends City$vouchersArgs<ExtArgs> = {}>(args?: Subset<T, City$vouchersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "findMany"> | Null>
    bilties<T extends City$biltiesArgs<ExtArgs> = {}>(args?: Subset<T, City$biltiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "findMany"> | Null>
    parties<T extends City$partiesArgs<ExtArgs> = {}>(args?: Subset<T, City$partiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the City model
   */ 
  interface CityFieldRefs {
    readonly id: FieldRef<"City", 'Int'>
    readonly name: FieldRef<"City", 'String'>
    readonly isActive: FieldRef<"City", 'Boolean'>
    readonly deliveryChargeType: FieldRef<"City", 'String'>
    readonly deliveryChargePercent: FieldRef<"City", 'Int'>
    readonly createdAt: FieldRef<"City", 'DateTime'>
    readonly updatedAt: FieldRef<"City", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * City findUnique
   */
  export type CityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter, which City to fetch.
     */
    where: CityWhereUniqueInput
  }

  /**
   * City findUniqueOrThrow
   */
  export type CityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter, which City to fetch.
     */
    where: CityWhereUniqueInput
  }

  /**
   * City findFirst
   */
  export type CityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter, which City to fetch.
     */
    where?: CityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cities to fetch.
     */
    orderBy?: CityOrderByWithRelationInput | CityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cities.
     */
    cursor?: CityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cities.
     */
    distinct?: CityScalarFieldEnum | CityScalarFieldEnum[]
  }

  /**
   * City findFirstOrThrow
   */
  export type CityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter, which City to fetch.
     */
    where?: CityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cities to fetch.
     */
    orderBy?: CityOrderByWithRelationInput | CityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cities.
     */
    cursor?: CityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cities.
     */
    distinct?: CityScalarFieldEnum | CityScalarFieldEnum[]
  }

  /**
   * City findMany
   */
  export type CityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter, which Cities to fetch.
     */
    where?: CityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cities to fetch.
     */
    orderBy?: CityOrderByWithRelationInput | CityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Cities.
     */
    cursor?: CityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cities.
     */
    skip?: number
    distinct?: CityScalarFieldEnum | CityScalarFieldEnum[]
  }

  /**
   * City create
   */
  export type CityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * The data needed to create a City.
     */
    data: XOR<CityCreateInput, CityUncheckedCreateInput>
  }

  /**
   * City createMany
   */
  export type CityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Cities.
     */
    data: CityCreateManyInput | CityCreateManyInput[]
  }

  /**
   * City createManyAndReturn
   */
  export type CityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Cities.
     */
    data: CityCreateManyInput | CityCreateManyInput[]
  }

  /**
   * City update
   */
  export type CityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * The data needed to update a City.
     */
    data: XOR<CityUpdateInput, CityUncheckedUpdateInput>
    /**
     * Choose, which City to update.
     */
    where: CityWhereUniqueInput
  }

  /**
   * City updateMany
   */
  export type CityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Cities.
     */
    data: XOR<CityUpdateManyMutationInput, CityUncheckedUpdateManyInput>
    /**
     * Filter which Cities to update
     */
    where?: CityWhereInput
  }

  /**
   * City upsert
   */
  export type CityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * The filter to search for the City to update in case it exists.
     */
    where: CityWhereUniqueInput
    /**
     * In case the City found by the `where` argument doesn't exist, create a new City with this data.
     */
    create: XOR<CityCreateInput, CityUncheckedCreateInput>
    /**
     * In case the City was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CityUpdateInput, CityUncheckedUpdateInput>
  }

  /**
   * City delete
   */
  export type CityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
    /**
     * Filter which City to delete.
     */
    where: CityWhereUniqueInput
  }

  /**
   * City deleteMany
   */
  export type CityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cities to delete
     */
    where?: CityWhereInput
  }

  /**
   * City.generalRates
   */
  export type City$generalRatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    where?: GeneralRateWhereInput
    orderBy?: GeneralRateOrderByWithRelationInput | GeneralRateOrderByWithRelationInput[]
    cursor?: GeneralRateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GeneralRateScalarFieldEnum | GeneralRateScalarFieldEnum[]
  }

  /**
   * City.vouchers
   */
  export type City$vouchersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    where?: VoucherWhereInput
    orderBy?: VoucherOrderByWithRelationInput | VoucherOrderByWithRelationInput[]
    cursor?: VoucherWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VoucherScalarFieldEnum | VoucherScalarFieldEnum[]
  }

  /**
   * City.bilties
   */
  export type City$biltiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    where?: BiltyWhereInput
    orderBy?: BiltyOrderByWithRelationInput | BiltyOrderByWithRelationInput[]
    cursor?: BiltyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BiltyScalarFieldEnum | BiltyScalarFieldEnum[]
  }

  /**
   * City.parties
   */
  export type City$partiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    where?: PartyWhereInput
    orderBy?: PartyOrderByWithRelationInput | PartyOrderByWithRelationInput[]
    cursor?: PartyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PartyScalarFieldEnum | PartyScalarFieldEnum[]
  }

  /**
   * City without action
   */
  export type CityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the City
     */
    select?: CitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CityInclude<ExtArgs> | null
  }


  /**
   * Model Party
   */

  export type AggregateParty = {
    _count: PartyCountAggregateOutputType | null
    _avg: PartyAvgAggregateOutputType | null
    _sum: PartySumAggregateOutputType | null
    _min: PartyMinAggregateOutputType | null
    _max: PartyMaxAggregateOutputType | null
  }

  export type PartyAvgAggregateOutputType = {
    id: number | null
    cityId: number | null
    itemId: number | null
    subItemId: number | null
    rent: number | null
    labor: number | null
    biltyCharges: number | null
    tt: number | null
  }

  export type PartySumAggregateOutputType = {
    id: number | null
    cityId: number | null
    itemId: number | null
    subItemId: number | null
    rent: number | null
    labor: number | null
    biltyCharges: number | null
    tt: number | null
  }

  export type PartyMinAggregateOutputType = {
    id: number | null
    name: string | null
    cityId: number | null
    itemId: number | null
    subItemId: number | null
    rent: number | null
    labor: number | null
    biltyCharges: number | null
    tt: number | null
    partyType: string | null
    ttEnabled: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PartyMaxAggregateOutputType = {
    id: number | null
    name: string | null
    cityId: number | null
    itemId: number | null
    subItemId: number | null
    rent: number | null
    labor: number | null
    biltyCharges: number | null
    tt: number | null
    partyType: string | null
    ttEnabled: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PartyCountAggregateOutputType = {
    id: number
    name: number
    cityId: number
    itemId: number
    subItemId: number
    rent: number
    labor: number
    biltyCharges: number
    tt: number
    partyType: number
    ttEnabled: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PartyAvgAggregateInputType = {
    id?: true
    cityId?: true
    itemId?: true
    subItemId?: true
    rent?: true
    labor?: true
    biltyCharges?: true
    tt?: true
  }

  export type PartySumAggregateInputType = {
    id?: true
    cityId?: true
    itemId?: true
    subItemId?: true
    rent?: true
    labor?: true
    biltyCharges?: true
    tt?: true
  }

  export type PartyMinAggregateInputType = {
    id?: true
    name?: true
    cityId?: true
    itemId?: true
    subItemId?: true
    rent?: true
    labor?: true
    biltyCharges?: true
    tt?: true
    partyType?: true
    ttEnabled?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PartyMaxAggregateInputType = {
    id?: true
    name?: true
    cityId?: true
    itemId?: true
    subItemId?: true
    rent?: true
    labor?: true
    biltyCharges?: true
    tt?: true
    partyType?: true
    ttEnabled?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PartyCountAggregateInputType = {
    id?: true
    name?: true
    cityId?: true
    itemId?: true
    subItemId?: true
    rent?: true
    labor?: true
    biltyCharges?: true
    tt?: true
    partyType?: true
    ttEnabled?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PartyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Party to aggregate.
     */
    where?: PartyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Parties to fetch.
     */
    orderBy?: PartyOrderByWithRelationInput | PartyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PartyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Parties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Parties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Parties
    **/
    _count?: true | PartyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PartyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PartySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PartyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PartyMaxAggregateInputType
  }

  export type GetPartyAggregateType<T extends PartyAggregateArgs> = {
        [P in keyof T & keyof AggregateParty]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateParty[P]>
      : GetScalarType<T[P], AggregateParty[P]>
  }




  export type PartyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartyWhereInput
    orderBy?: PartyOrderByWithAggregationInput | PartyOrderByWithAggregationInput[]
    by: PartyScalarFieldEnum[] | PartyScalarFieldEnum
    having?: PartyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PartyCountAggregateInputType | true
    _avg?: PartyAvgAggregateInputType
    _sum?: PartySumAggregateInputType
    _min?: PartyMinAggregateInputType
    _max?: PartyMaxAggregateInputType
  }

  export type PartyGroupByOutputType = {
    id: number
    name: string
    cityId: number
    itemId: number | null
    subItemId: number | null
    rent: number
    labor: number
    biltyCharges: number
    tt: number
    partyType: string
    ttEnabled: boolean
    createdAt: Date
    updatedAt: Date
    _count: PartyCountAggregateOutputType | null
    _avg: PartyAvgAggregateOutputType | null
    _sum: PartySumAggregateOutputType | null
    _min: PartyMinAggregateOutputType | null
    _max: PartyMaxAggregateOutputType | null
  }

  type GetPartyGroupByPayload<T extends PartyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PartyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PartyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PartyGroupByOutputType[P]>
            : GetScalarType<T[P], PartyGroupByOutputType[P]>
        }
      >
    >


  export type PartySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    cityId?: boolean
    itemId?: boolean
    subItemId?: boolean
    rent?: boolean
    labor?: boolean
    biltyCharges?: boolean
    tt?: boolean
    partyType?: boolean
    ttEnabled?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    city?: boolean | CityDefaultArgs<ExtArgs>
    item?: boolean | Party$itemArgs<ExtArgs>
    subItem?: boolean | Party$subItemArgs<ExtArgs>
    bilties?: boolean | Party$biltiesArgs<ExtArgs>
    _count?: boolean | PartyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["party"]>

  export type PartySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    cityId?: boolean
    itemId?: boolean
    subItemId?: boolean
    rent?: boolean
    labor?: boolean
    biltyCharges?: boolean
    tt?: boolean
    partyType?: boolean
    ttEnabled?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    city?: boolean | CityDefaultArgs<ExtArgs>
    item?: boolean | Party$itemArgs<ExtArgs>
    subItem?: boolean | Party$subItemArgs<ExtArgs>
  }, ExtArgs["result"]["party"]>

  export type PartySelectScalar = {
    id?: boolean
    name?: boolean
    cityId?: boolean
    itemId?: boolean
    subItemId?: boolean
    rent?: boolean
    labor?: boolean
    biltyCharges?: boolean
    tt?: boolean
    partyType?: boolean
    ttEnabled?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PartyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    city?: boolean | CityDefaultArgs<ExtArgs>
    item?: boolean | Party$itemArgs<ExtArgs>
    subItem?: boolean | Party$subItemArgs<ExtArgs>
    bilties?: boolean | Party$biltiesArgs<ExtArgs>
    _count?: boolean | PartyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PartyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    city?: boolean | CityDefaultArgs<ExtArgs>
    item?: boolean | Party$itemArgs<ExtArgs>
    subItem?: boolean | Party$subItemArgs<ExtArgs>
  }

  export type $PartyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Party"
    objects: {
      city: Prisma.$CityPayload<ExtArgs>
      item: Prisma.$ItemPayload<ExtArgs> | null
      subItem: Prisma.$SubItemPayload<ExtArgs> | null
      bilties: Prisma.$BiltyPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      cityId: number
      itemId: number | null
      subItemId: number | null
      rent: number
      labor: number
      biltyCharges: number
      tt: number
      partyType: string
      ttEnabled: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["party"]>
    composites: {}
  }

  type PartyGetPayload<S extends boolean | null | undefined | PartyDefaultArgs> = $Result.GetResult<Prisma.$PartyPayload, S>

  type PartyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PartyFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PartyCountAggregateInputType | true
    }

  export interface PartyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Party'], meta: { name: 'Party' } }
    /**
     * Find zero or one Party that matches the filter.
     * @param {PartyFindUniqueArgs} args - Arguments to find a Party
     * @example
     * // Get one Party
     * const party = await prisma.party.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PartyFindUniqueArgs>(args: SelectSubset<T, PartyFindUniqueArgs<ExtArgs>>): Prisma__PartyClient<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Party that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PartyFindUniqueOrThrowArgs} args - Arguments to find a Party
     * @example
     * // Get one Party
     * const party = await prisma.party.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PartyFindUniqueOrThrowArgs>(args: SelectSubset<T, PartyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PartyClient<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Party that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartyFindFirstArgs} args - Arguments to find a Party
     * @example
     * // Get one Party
     * const party = await prisma.party.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PartyFindFirstArgs>(args?: SelectSubset<T, PartyFindFirstArgs<ExtArgs>>): Prisma__PartyClient<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Party that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartyFindFirstOrThrowArgs} args - Arguments to find a Party
     * @example
     * // Get one Party
     * const party = await prisma.party.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PartyFindFirstOrThrowArgs>(args?: SelectSubset<T, PartyFindFirstOrThrowArgs<ExtArgs>>): Prisma__PartyClient<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Parties that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Parties
     * const parties = await prisma.party.findMany()
     * 
     * // Get first 10 Parties
     * const parties = await prisma.party.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const partyWithIdOnly = await prisma.party.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PartyFindManyArgs>(args?: SelectSubset<T, PartyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Party.
     * @param {PartyCreateArgs} args - Arguments to create a Party.
     * @example
     * // Create one Party
     * const Party = await prisma.party.create({
     *   data: {
     *     // ... data to create a Party
     *   }
     * })
     * 
     */
    create<T extends PartyCreateArgs>(args: SelectSubset<T, PartyCreateArgs<ExtArgs>>): Prisma__PartyClient<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Parties.
     * @param {PartyCreateManyArgs} args - Arguments to create many Parties.
     * @example
     * // Create many Parties
     * const party = await prisma.party.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PartyCreateManyArgs>(args?: SelectSubset<T, PartyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Parties and returns the data saved in the database.
     * @param {PartyCreateManyAndReturnArgs} args - Arguments to create many Parties.
     * @example
     * // Create many Parties
     * const party = await prisma.party.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Parties and only return the `id`
     * const partyWithIdOnly = await prisma.party.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PartyCreateManyAndReturnArgs>(args?: SelectSubset<T, PartyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Party.
     * @param {PartyDeleteArgs} args - Arguments to delete one Party.
     * @example
     * // Delete one Party
     * const Party = await prisma.party.delete({
     *   where: {
     *     // ... filter to delete one Party
     *   }
     * })
     * 
     */
    delete<T extends PartyDeleteArgs>(args: SelectSubset<T, PartyDeleteArgs<ExtArgs>>): Prisma__PartyClient<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Party.
     * @param {PartyUpdateArgs} args - Arguments to update one Party.
     * @example
     * // Update one Party
     * const party = await prisma.party.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PartyUpdateArgs>(args: SelectSubset<T, PartyUpdateArgs<ExtArgs>>): Prisma__PartyClient<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Parties.
     * @param {PartyDeleteManyArgs} args - Arguments to filter Parties to delete.
     * @example
     * // Delete a few Parties
     * const { count } = await prisma.party.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PartyDeleteManyArgs>(args?: SelectSubset<T, PartyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Parties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Parties
     * const party = await prisma.party.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PartyUpdateManyArgs>(args: SelectSubset<T, PartyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Party.
     * @param {PartyUpsertArgs} args - Arguments to update or create a Party.
     * @example
     * // Update or create a Party
     * const party = await prisma.party.upsert({
     *   create: {
     *     // ... data to create a Party
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Party we want to update
     *   }
     * })
     */
    upsert<T extends PartyUpsertArgs>(args: SelectSubset<T, PartyUpsertArgs<ExtArgs>>): Prisma__PartyClient<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Parties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartyCountArgs} args - Arguments to filter Parties to count.
     * @example
     * // Count the number of Parties
     * const count = await prisma.party.count({
     *   where: {
     *     // ... the filter for the Parties we want to count
     *   }
     * })
    **/
    count<T extends PartyCountArgs>(
      args?: Subset<T, PartyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PartyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Party.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PartyAggregateArgs>(args: Subset<T, PartyAggregateArgs>): Prisma.PrismaPromise<GetPartyAggregateType<T>>

    /**
     * Group by Party.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartyGroupByArgs} args - Group by arguments.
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
      T extends PartyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PartyGroupByArgs['orderBy'] }
        : { orderBy?: PartyGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PartyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPartyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Party model
   */
  readonly fields: PartyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Party.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PartyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    city<T extends CityDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CityDefaultArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    item<T extends Party$itemArgs<ExtArgs> = {}>(args?: Subset<T, Party$itemArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    subItem<T extends Party$subItemArgs<ExtArgs> = {}>(args?: Subset<T, Party$subItemArgs<ExtArgs>>): Prisma__SubItemClient<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    bilties<T extends Party$biltiesArgs<ExtArgs> = {}>(args?: Subset<T, Party$biltiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the Party model
   */ 
  interface PartyFieldRefs {
    readonly id: FieldRef<"Party", 'Int'>
    readonly name: FieldRef<"Party", 'String'>
    readonly cityId: FieldRef<"Party", 'Int'>
    readonly itemId: FieldRef<"Party", 'Int'>
    readonly subItemId: FieldRef<"Party", 'Int'>
    readonly rent: FieldRef<"Party", 'Int'>
    readonly labor: FieldRef<"Party", 'Int'>
    readonly biltyCharges: FieldRef<"Party", 'Int'>
    readonly tt: FieldRef<"Party", 'Int'>
    readonly partyType: FieldRef<"Party", 'String'>
    readonly ttEnabled: FieldRef<"Party", 'Boolean'>
    readonly createdAt: FieldRef<"Party", 'DateTime'>
    readonly updatedAt: FieldRef<"Party", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Party findUnique
   */
  export type PartyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    /**
     * Filter, which Party to fetch.
     */
    where: PartyWhereUniqueInput
  }

  /**
   * Party findUniqueOrThrow
   */
  export type PartyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    /**
     * Filter, which Party to fetch.
     */
    where: PartyWhereUniqueInput
  }

  /**
   * Party findFirst
   */
  export type PartyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    /**
     * Filter, which Party to fetch.
     */
    where?: PartyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Parties to fetch.
     */
    orderBy?: PartyOrderByWithRelationInput | PartyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Parties.
     */
    cursor?: PartyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Parties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Parties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Parties.
     */
    distinct?: PartyScalarFieldEnum | PartyScalarFieldEnum[]
  }

  /**
   * Party findFirstOrThrow
   */
  export type PartyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    /**
     * Filter, which Party to fetch.
     */
    where?: PartyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Parties to fetch.
     */
    orderBy?: PartyOrderByWithRelationInput | PartyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Parties.
     */
    cursor?: PartyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Parties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Parties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Parties.
     */
    distinct?: PartyScalarFieldEnum | PartyScalarFieldEnum[]
  }

  /**
   * Party findMany
   */
  export type PartyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    /**
     * Filter, which Parties to fetch.
     */
    where?: PartyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Parties to fetch.
     */
    orderBy?: PartyOrderByWithRelationInput | PartyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Parties.
     */
    cursor?: PartyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Parties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Parties.
     */
    skip?: number
    distinct?: PartyScalarFieldEnum | PartyScalarFieldEnum[]
  }

  /**
   * Party create
   */
  export type PartyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    /**
     * The data needed to create a Party.
     */
    data: XOR<PartyCreateInput, PartyUncheckedCreateInput>
  }

  /**
   * Party createMany
   */
  export type PartyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Parties.
     */
    data: PartyCreateManyInput | PartyCreateManyInput[]
  }

  /**
   * Party createManyAndReturn
   */
  export type PartyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Parties.
     */
    data: PartyCreateManyInput | PartyCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Party update
   */
  export type PartyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    /**
     * The data needed to update a Party.
     */
    data: XOR<PartyUpdateInput, PartyUncheckedUpdateInput>
    /**
     * Choose, which Party to update.
     */
    where: PartyWhereUniqueInput
  }

  /**
   * Party updateMany
   */
  export type PartyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Parties.
     */
    data: XOR<PartyUpdateManyMutationInput, PartyUncheckedUpdateManyInput>
    /**
     * Filter which Parties to update
     */
    where?: PartyWhereInput
  }

  /**
   * Party upsert
   */
  export type PartyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    /**
     * The filter to search for the Party to update in case it exists.
     */
    where: PartyWhereUniqueInput
    /**
     * In case the Party found by the `where` argument doesn't exist, create a new Party with this data.
     */
    create: XOR<PartyCreateInput, PartyUncheckedCreateInput>
    /**
     * In case the Party was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PartyUpdateInput, PartyUncheckedUpdateInput>
  }

  /**
   * Party delete
   */
  export type PartyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    /**
     * Filter which Party to delete.
     */
    where: PartyWhereUniqueInput
  }

  /**
   * Party deleteMany
   */
  export type PartyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Parties to delete
     */
    where?: PartyWhereInput
  }

  /**
   * Party.item
   */
  export type Party$itemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    where?: ItemWhereInput
  }

  /**
   * Party.subItem
   */
  export type Party$subItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    where?: SubItemWhereInput
  }

  /**
   * Party.bilties
   */
  export type Party$biltiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    where?: BiltyWhereInput
    orderBy?: BiltyOrderByWithRelationInput | BiltyOrderByWithRelationInput[]
    cursor?: BiltyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BiltyScalarFieldEnum | BiltyScalarFieldEnum[]
  }

  /**
   * Party without action
   */
  export type PartyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
  }


  /**
   * Model Item
   */

  export type AggregateItem = {
    _count: ItemCountAggregateOutputType | null
    _avg: ItemAvgAggregateOutputType | null
    _sum: ItemSumAggregateOutputType | null
    _min: ItemMinAggregateOutputType | null
    _max: ItemMaxAggregateOutputType | null
  }

  export type ItemAvgAggregateOutputType = {
    id: number | null
  }

  export type ItemSumAggregateOutputType = {
    id: number | null
  }

  export type ItemMinAggregateOutputType = {
    id: number | null
    name: string | null
    chargeBy: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ItemMaxAggregateOutputType = {
    id: number | null
    name: string | null
    chargeBy: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ItemCountAggregateOutputType = {
    id: number
    name: number
    chargeBy: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ItemAvgAggregateInputType = {
    id?: true
  }

  export type ItemSumAggregateInputType = {
    id?: true
  }

  export type ItemMinAggregateInputType = {
    id?: true
    name?: true
    chargeBy?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ItemMaxAggregateInputType = {
    id?: true
    name?: true
    chargeBy?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ItemCountAggregateInputType = {
    id?: true
    name?: true
    chargeBy?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Item to aggregate.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Items
    **/
    _count?: true | ItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ItemMaxAggregateInputType
  }

  export type GetItemAggregateType<T extends ItemAggregateArgs> = {
        [P in keyof T & keyof AggregateItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateItem[P]>
      : GetScalarType<T[P], AggregateItem[P]>
  }




  export type ItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ItemWhereInput
    orderBy?: ItemOrderByWithAggregationInput | ItemOrderByWithAggregationInput[]
    by: ItemScalarFieldEnum[] | ItemScalarFieldEnum
    having?: ItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ItemCountAggregateInputType | true
    _avg?: ItemAvgAggregateInputType
    _sum?: ItemSumAggregateInputType
    _min?: ItemMinAggregateInputType
    _max?: ItemMaxAggregateInputType
  }

  export type ItemGroupByOutputType = {
    id: number
    name: string
    chargeBy: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: ItemCountAggregateOutputType | null
    _avg: ItemAvgAggregateOutputType | null
    _sum: ItemSumAggregateOutputType | null
    _min: ItemMinAggregateOutputType | null
    _max: ItemMaxAggregateOutputType | null
  }

  type GetItemGroupByPayload<T extends ItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ItemGroupByOutputType[P]>
            : GetScalarType<T[P], ItemGroupByOutputType[P]>
        }
      >
    >


  export type ItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    chargeBy?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    generalRates?: boolean | Item$generalRatesArgs<ExtArgs>
    bilties?: boolean | Item$biltiesArgs<ExtArgs>
    rateHistory?: boolean | Item$rateHistoryArgs<ExtArgs>
    parties?: boolean | Item$partiesArgs<ExtArgs>
    subItems?: boolean | Item$subItemsArgs<ExtArgs>
    _count?: boolean | ItemCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["item"]>

  export type ItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    chargeBy?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["item"]>

  export type ItemSelectScalar = {
    id?: boolean
    name?: boolean
    chargeBy?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    generalRates?: boolean | Item$generalRatesArgs<ExtArgs>
    bilties?: boolean | Item$biltiesArgs<ExtArgs>
    rateHistory?: boolean | Item$rateHistoryArgs<ExtArgs>
    parties?: boolean | Item$partiesArgs<ExtArgs>
    subItems?: boolean | Item$subItemsArgs<ExtArgs>
    _count?: boolean | ItemCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Item"
    objects: {
      generalRates: Prisma.$GeneralRatePayload<ExtArgs>[]
      bilties: Prisma.$BiltyPayload<ExtArgs>[]
      rateHistory: Prisma.$RateHistoryPayload<ExtArgs>[]
      parties: Prisma.$PartyPayload<ExtArgs>[]
      subItems: Prisma.$SubItemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      chargeBy: string
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["item"]>
    composites: {}
  }

  type ItemGetPayload<S extends boolean | null | undefined | ItemDefaultArgs> = $Result.GetResult<Prisma.$ItemPayload, S>

  type ItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ItemFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ItemCountAggregateInputType | true
    }

  export interface ItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Item'], meta: { name: 'Item' } }
    /**
     * Find zero or one Item that matches the filter.
     * @param {ItemFindUniqueArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ItemFindUniqueArgs>(args: SelectSubset<T, ItemFindUniqueArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Item that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ItemFindUniqueOrThrowArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ItemFindUniqueOrThrowArgs>(args: SelectSubset<T, ItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Item that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemFindFirstArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ItemFindFirstArgs>(args?: SelectSubset<T, ItemFindFirstArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Item that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemFindFirstOrThrowArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ItemFindFirstOrThrowArgs>(args?: SelectSubset<T, ItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Items that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Items
     * const items = await prisma.item.findMany()
     * 
     * // Get first 10 Items
     * const items = await prisma.item.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const itemWithIdOnly = await prisma.item.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ItemFindManyArgs>(args?: SelectSubset<T, ItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Item.
     * @param {ItemCreateArgs} args - Arguments to create a Item.
     * @example
     * // Create one Item
     * const Item = await prisma.item.create({
     *   data: {
     *     // ... data to create a Item
     *   }
     * })
     * 
     */
    create<T extends ItemCreateArgs>(args: SelectSubset<T, ItemCreateArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Items.
     * @param {ItemCreateManyArgs} args - Arguments to create many Items.
     * @example
     * // Create many Items
     * const item = await prisma.item.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ItemCreateManyArgs>(args?: SelectSubset<T, ItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Items and returns the data saved in the database.
     * @param {ItemCreateManyAndReturnArgs} args - Arguments to create many Items.
     * @example
     * // Create many Items
     * const item = await prisma.item.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Items and only return the `id`
     * const itemWithIdOnly = await prisma.item.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ItemCreateManyAndReturnArgs>(args?: SelectSubset<T, ItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Item.
     * @param {ItemDeleteArgs} args - Arguments to delete one Item.
     * @example
     * // Delete one Item
     * const Item = await prisma.item.delete({
     *   where: {
     *     // ... filter to delete one Item
     *   }
     * })
     * 
     */
    delete<T extends ItemDeleteArgs>(args: SelectSubset<T, ItemDeleteArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Item.
     * @param {ItemUpdateArgs} args - Arguments to update one Item.
     * @example
     * // Update one Item
     * const item = await prisma.item.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ItemUpdateArgs>(args: SelectSubset<T, ItemUpdateArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Items.
     * @param {ItemDeleteManyArgs} args - Arguments to filter Items to delete.
     * @example
     * // Delete a few Items
     * const { count } = await prisma.item.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ItemDeleteManyArgs>(args?: SelectSubset<T, ItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Items
     * const item = await prisma.item.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ItemUpdateManyArgs>(args: SelectSubset<T, ItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Item.
     * @param {ItemUpsertArgs} args - Arguments to update or create a Item.
     * @example
     * // Update or create a Item
     * const item = await prisma.item.upsert({
     *   create: {
     *     // ... data to create a Item
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Item we want to update
     *   }
     * })
     */
    upsert<T extends ItemUpsertArgs>(args: SelectSubset<T, ItemUpsertArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemCountArgs} args - Arguments to filter Items to count.
     * @example
     * // Count the number of Items
     * const count = await prisma.item.count({
     *   where: {
     *     // ... the filter for the Items we want to count
     *   }
     * })
    **/
    count<T extends ItemCountArgs>(
      args?: Subset<T, ItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ItemAggregateArgs>(args: Subset<T, ItemAggregateArgs>): Prisma.PrismaPromise<GetItemAggregateType<T>>

    /**
     * Group by Item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemGroupByArgs} args - Group by arguments.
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
      T extends ItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ItemGroupByArgs['orderBy'] }
        : { orderBy?: ItemGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Item model
   */
  readonly fields: ItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Item.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    generalRates<T extends Item$generalRatesArgs<ExtArgs> = {}>(args?: Subset<T, Item$generalRatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "findMany"> | Null>
    bilties<T extends Item$biltiesArgs<ExtArgs> = {}>(args?: Subset<T, Item$biltiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "findMany"> | Null>
    rateHistory<T extends Item$rateHistoryArgs<ExtArgs> = {}>(args?: Subset<T, Item$rateHistoryArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "findMany"> | Null>
    parties<T extends Item$partiesArgs<ExtArgs> = {}>(args?: Subset<T, Item$partiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "findMany"> | Null>
    subItems<T extends Item$subItemsArgs<ExtArgs> = {}>(args?: Subset<T, Item$subItemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the Item model
   */ 
  interface ItemFieldRefs {
    readonly id: FieldRef<"Item", 'Int'>
    readonly name: FieldRef<"Item", 'String'>
    readonly chargeBy: FieldRef<"Item", 'String'>
    readonly isActive: FieldRef<"Item", 'Boolean'>
    readonly createdAt: FieldRef<"Item", 'DateTime'>
    readonly updatedAt: FieldRef<"Item", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Item findUnique
   */
  export type ItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item findUniqueOrThrow
   */
  export type ItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item findFirst
   */
  export type ItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Items.
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Items.
     */
    distinct?: ItemScalarFieldEnum | ItemScalarFieldEnum[]
  }

  /**
   * Item findFirstOrThrow
   */
  export type ItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Items.
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Items.
     */
    distinct?: ItemScalarFieldEnum | ItemScalarFieldEnum[]
  }

  /**
   * Item findMany
   */
  export type ItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter, which Items to fetch.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Items.
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    distinct?: ItemScalarFieldEnum | ItemScalarFieldEnum[]
  }

  /**
   * Item create
   */
  export type ItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * The data needed to create a Item.
     */
    data: XOR<ItemCreateInput, ItemUncheckedCreateInput>
  }

  /**
   * Item createMany
   */
  export type ItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Items.
     */
    data: ItemCreateManyInput | ItemCreateManyInput[]
  }

  /**
   * Item createManyAndReturn
   */
  export type ItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Items.
     */
    data: ItemCreateManyInput | ItemCreateManyInput[]
  }

  /**
   * Item update
   */
  export type ItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * The data needed to update a Item.
     */
    data: XOR<ItemUpdateInput, ItemUncheckedUpdateInput>
    /**
     * Choose, which Item to update.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item updateMany
   */
  export type ItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Items.
     */
    data: XOR<ItemUpdateManyMutationInput, ItemUncheckedUpdateManyInput>
    /**
     * Filter which Items to update
     */
    where?: ItemWhereInput
  }

  /**
   * Item upsert
   */
  export type ItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * The filter to search for the Item to update in case it exists.
     */
    where: ItemWhereUniqueInput
    /**
     * In case the Item found by the `where` argument doesn't exist, create a new Item with this data.
     */
    create: XOR<ItemCreateInput, ItemUncheckedCreateInput>
    /**
     * In case the Item was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ItemUpdateInput, ItemUncheckedUpdateInput>
  }

  /**
   * Item delete
   */
  export type ItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter which Item to delete.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item deleteMany
   */
  export type ItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Items to delete
     */
    where?: ItemWhereInput
  }

  /**
   * Item.generalRates
   */
  export type Item$generalRatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    where?: GeneralRateWhereInput
    orderBy?: GeneralRateOrderByWithRelationInput | GeneralRateOrderByWithRelationInput[]
    cursor?: GeneralRateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GeneralRateScalarFieldEnum | GeneralRateScalarFieldEnum[]
  }

  /**
   * Item.bilties
   */
  export type Item$biltiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    where?: BiltyWhereInput
    orderBy?: BiltyOrderByWithRelationInput | BiltyOrderByWithRelationInput[]
    cursor?: BiltyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BiltyScalarFieldEnum | BiltyScalarFieldEnum[]
  }

  /**
   * Item.rateHistory
   */
  export type Item$rateHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
    where?: RateHistoryWhereInput
    orderBy?: RateHistoryOrderByWithRelationInput | RateHistoryOrderByWithRelationInput[]
    cursor?: RateHistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RateHistoryScalarFieldEnum | RateHistoryScalarFieldEnum[]
  }

  /**
   * Item.parties
   */
  export type Item$partiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    where?: PartyWhereInput
    orderBy?: PartyOrderByWithRelationInput | PartyOrderByWithRelationInput[]
    cursor?: PartyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PartyScalarFieldEnum | PartyScalarFieldEnum[]
  }

  /**
   * Item.subItems
   */
  export type Item$subItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    where?: SubItemWhereInput
    orderBy?: SubItemOrderByWithRelationInput | SubItemOrderByWithRelationInput[]
    cursor?: SubItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SubItemScalarFieldEnum | SubItemScalarFieldEnum[]
  }

  /**
   * Item without action
   */
  export type ItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
  }


  /**
   * Model SubItem
   */

  export type AggregateSubItem = {
    _count: SubItemCountAggregateOutputType | null
    _avg: SubItemAvgAggregateOutputType | null
    _sum: SubItemSumAggregateOutputType | null
    _min: SubItemMinAggregateOutputType | null
    _max: SubItemMaxAggregateOutputType | null
  }

  export type SubItemAvgAggregateOutputType = {
    id: number | null
    itemId: number | null
  }

  export type SubItemSumAggregateOutputType = {
    id: number | null
    itemId: number | null
  }

  export type SubItemMinAggregateOutputType = {
    id: number | null
    name: string | null
    itemId: number | null
    isActive: boolean | null
    createdAt: Date | null
  }

  export type SubItemMaxAggregateOutputType = {
    id: number | null
    name: string | null
    itemId: number | null
    isActive: boolean | null
    createdAt: Date | null
  }

  export type SubItemCountAggregateOutputType = {
    id: number
    name: number
    itemId: number
    isActive: number
    createdAt: number
    _all: number
  }


  export type SubItemAvgAggregateInputType = {
    id?: true
    itemId?: true
  }

  export type SubItemSumAggregateInputType = {
    id?: true
    itemId?: true
  }

  export type SubItemMinAggregateInputType = {
    id?: true
    name?: true
    itemId?: true
    isActive?: true
    createdAt?: true
  }

  export type SubItemMaxAggregateInputType = {
    id?: true
    name?: true
    itemId?: true
    isActive?: true
    createdAt?: true
  }

  export type SubItemCountAggregateInputType = {
    id?: true
    name?: true
    itemId?: true
    isActive?: true
    createdAt?: true
    _all?: true
  }

  export type SubItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SubItem to aggregate.
     */
    where?: SubItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubItems to fetch.
     */
    orderBy?: SubItemOrderByWithRelationInput | SubItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SubItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SubItems
    **/
    _count?: true | SubItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SubItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SubItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SubItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SubItemMaxAggregateInputType
  }

  export type GetSubItemAggregateType<T extends SubItemAggregateArgs> = {
        [P in keyof T & keyof AggregateSubItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSubItem[P]>
      : GetScalarType<T[P], AggregateSubItem[P]>
  }




  export type SubItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubItemWhereInput
    orderBy?: SubItemOrderByWithAggregationInput | SubItemOrderByWithAggregationInput[]
    by: SubItemScalarFieldEnum[] | SubItemScalarFieldEnum
    having?: SubItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SubItemCountAggregateInputType | true
    _avg?: SubItemAvgAggregateInputType
    _sum?: SubItemSumAggregateInputType
    _min?: SubItemMinAggregateInputType
    _max?: SubItemMaxAggregateInputType
  }

  export type SubItemGroupByOutputType = {
    id: number
    name: string
    itemId: number
    isActive: boolean
    createdAt: Date
    _count: SubItemCountAggregateOutputType | null
    _avg: SubItemAvgAggregateOutputType | null
    _sum: SubItemSumAggregateOutputType | null
    _min: SubItemMinAggregateOutputType | null
    _max: SubItemMaxAggregateOutputType | null
  }

  type GetSubItemGroupByPayload<T extends SubItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SubItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SubItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SubItemGroupByOutputType[P]>
            : GetScalarType<T[P], SubItemGroupByOutputType[P]>
        }
      >
    >


  export type SubItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    itemId?: boolean
    isActive?: boolean
    createdAt?: boolean
    item?: boolean | ItemDefaultArgs<ExtArgs>
    parties?: boolean | SubItem$partiesArgs<ExtArgs>
    generalRates?: boolean | SubItem$generalRatesArgs<ExtArgs>
    _count?: boolean | SubItemCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subItem"]>

  export type SubItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    itemId?: boolean
    isActive?: boolean
    createdAt?: boolean
    item?: boolean | ItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subItem"]>

  export type SubItemSelectScalar = {
    id?: boolean
    name?: boolean
    itemId?: boolean
    isActive?: boolean
    createdAt?: boolean
  }

  export type SubItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    item?: boolean | ItemDefaultArgs<ExtArgs>
    parties?: boolean | SubItem$partiesArgs<ExtArgs>
    generalRates?: boolean | SubItem$generalRatesArgs<ExtArgs>
    _count?: boolean | SubItemCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SubItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    item?: boolean | ItemDefaultArgs<ExtArgs>
  }

  export type $SubItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SubItem"
    objects: {
      item: Prisma.$ItemPayload<ExtArgs>
      parties: Prisma.$PartyPayload<ExtArgs>[]
      generalRates: Prisma.$GeneralRatePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      itemId: number
      isActive: boolean
      createdAt: Date
    }, ExtArgs["result"]["subItem"]>
    composites: {}
  }

  type SubItemGetPayload<S extends boolean | null | undefined | SubItemDefaultArgs> = $Result.GetResult<Prisma.$SubItemPayload, S>

  type SubItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SubItemFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SubItemCountAggregateInputType | true
    }

  export interface SubItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SubItem'], meta: { name: 'SubItem' } }
    /**
     * Find zero or one SubItem that matches the filter.
     * @param {SubItemFindUniqueArgs} args - Arguments to find a SubItem
     * @example
     * // Get one SubItem
     * const subItem = await prisma.subItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SubItemFindUniqueArgs>(args: SelectSubset<T, SubItemFindUniqueArgs<ExtArgs>>): Prisma__SubItemClient<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SubItem that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SubItemFindUniqueOrThrowArgs} args - Arguments to find a SubItem
     * @example
     * // Get one SubItem
     * const subItem = await prisma.subItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SubItemFindUniqueOrThrowArgs>(args: SelectSubset<T, SubItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SubItemClient<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SubItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubItemFindFirstArgs} args - Arguments to find a SubItem
     * @example
     * // Get one SubItem
     * const subItem = await prisma.subItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SubItemFindFirstArgs>(args?: SelectSubset<T, SubItemFindFirstArgs<ExtArgs>>): Prisma__SubItemClient<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SubItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubItemFindFirstOrThrowArgs} args - Arguments to find a SubItem
     * @example
     * // Get one SubItem
     * const subItem = await prisma.subItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SubItemFindFirstOrThrowArgs>(args?: SelectSubset<T, SubItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__SubItemClient<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SubItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SubItems
     * const subItems = await prisma.subItem.findMany()
     * 
     * // Get first 10 SubItems
     * const subItems = await prisma.subItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const subItemWithIdOnly = await prisma.subItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SubItemFindManyArgs>(args?: SelectSubset<T, SubItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SubItem.
     * @param {SubItemCreateArgs} args - Arguments to create a SubItem.
     * @example
     * // Create one SubItem
     * const SubItem = await prisma.subItem.create({
     *   data: {
     *     // ... data to create a SubItem
     *   }
     * })
     * 
     */
    create<T extends SubItemCreateArgs>(args: SelectSubset<T, SubItemCreateArgs<ExtArgs>>): Prisma__SubItemClient<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SubItems.
     * @param {SubItemCreateManyArgs} args - Arguments to create many SubItems.
     * @example
     * // Create many SubItems
     * const subItem = await prisma.subItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SubItemCreateManyArgs>(args?: SelectSubset<T, SubItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SubItems and returns the data saved in the database.
     * @param {SubItemCreateManyAndReturnArgs} args - Arguments to create many SubItems.
     * @example
     * // Create many SubItems
     * const subItem = await prisma.subItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SubItems and only return the `id`
     * const subItemWithIdOnly = await prisma.subItem.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SubItemCreateManyAndReturnArgs>(args?: SelectSubset<T, SubItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SubItem.
     * @param {SubItemDeleteArgs} args - Arguments to delete one SubItem.
     * @example
     * // Delete one SubItem
     * const SubItem = await prisma.subItem.delete({
     *   where: {
     *     // ... filter to delete one SubItem
     *   }
     * })
     * 
     */
    delete<T extends SubItemDeleteArgs>(args: SelectSubset<T, SubItemDeleteArgs<ExtArgs>>): Prisma__SubItemClient<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SubItem.
     * @param {SubItemUpdateArgs} args - Arguments to update one SubItem.
     * @example
     * // Update one SubItem
     * const subItem = await prisma.subItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SubItemUpdateArgs>(args: SelectSubset<T, SubItemUpdateArgs<ExtArgs>>): Prisma__SubItemClient<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SubItems.
     * @param {SubItemDeleteManyArgs} args - Arguments to filter SubItems to delete.
     * @example
     * // Delete a few SubItems
     * const { count } = await prisma.subItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SubItemDeleteManyArgs>(args?: SelectSubset<T, SubItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SubItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SubItems
     * const subItem = await prisma.subItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SubItemUpdateManyArgs>(args: SelectSubset<T, SubItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SubItem.
     * @param {SubItemUpsertArgs} args - Arguments to update or create a SubItem.
     * @example
     * // Update or create a SubItem
     * const subItem = await prisma.subItem.upsert({
     *   create: {
     *     // ... data to create a SubItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SubItem we want to update
     *   }
     * })
     */
    upsert<T extends SubItemUpsertArgs>(args: SelectSubset<T, SubItemUpsertArgs<ExtArgs>>): Prisma__SubItemClient<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SubItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubItemCountArgs} args - Arguments to filter SubItems to count.
     * @example
     * // Count the number of SubItems
     * const count = await prisma.subItem.count({
     *   where: {
     *     // ... the filter for the SubItems we want to count
     *   }
     * })
    **/
    count<T extends SubItemCountArgs>(
      args?: Subset<T, SubItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SubItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SubItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SubItemAggregateArgs>(args: Subset<T, SubItemAggregateArgs>): Prisma.PrismaPromise<GetSubItemAggregateType<T>>

    /**
     * Group by SubItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubItemGroupByArgs} args - Group by arguments.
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
      T extends SubItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SubItemGroupByArgs['orderBy'] }
        : { orderBy?: SubItemGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SubItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSubItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SubItem model
   */
  readonly fields: SubItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SubItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SubItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    item<T extends ItemDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ItemDefaultArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    parties<T extends SubItem$partiesArgs<ExtArgs> = {}>(args?: Subset<T, SubItem$partiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "findMany"> | Null>
    generalRates<T extends SubItem$generalRatesArgs<ExtArgs> = {}>(args?: Subset<T, SubItem$generalRatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the SubItem model
   */ 
  interface SubItemFieldRefs {
    readonly id: FieldRef<"SubItem", 'Int'>
    readonly name: FieldRef<"SubItem", 'String'>
    readonly itemId: FieldRef<"SubItem", 'Int'>
    readonly isActive: FieldRef<"SubItem", 'Boolean'>
    readonly createdAt: FieldRef<"SubItem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SubItem findUnique
   */
  export type SubItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    /**
     * Filter, which SubItem to fetch.
     */
    where: SubItemWhereUniqueInput
  }

  /**
   * SubItem findUniqueOrThrow
   */
  export type SubItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    /**
     * Filter, which SubItem to fetch.
     */
    where: SubItemWhereUniqueInput
  }

  /**
   * SubItem findFirst
   */
  export type SubItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    /**
     * Filter, which SubItem to fetch.
     */
    where?: SubItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubItems to fetch.
     */
    orderBy?: SubItemOrderByWithRelationInput | SubItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SubItems.
     */
    cursor?: SubItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SubItems.
     */
    distinct?: SubItemScalarFieldEnum | SubItemScalarFieldEnum[]
  }

  /**
   * SubItem findFirstOrThrow
   */
  export type SubItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    /**
     * Filter, which SubItem to fetch.
     */
    where?: SubItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubItems to fetch.
     */
    orderBy?: SubItemOrderByWithRelationInput | SubItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SubItems.
     */
    cursor?: SubItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SubItems.
     */
    distinct?: SubItemScalarFieldEnum | SubItemScalarFieldEnum[]
  }

  /**
   * SubItem findMany
   */
  export type SubItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    /**
     * Filter, which SubItems to fetch.
     */
    where?: SubItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubItems to fetch.
     */
    orderBy?: SubItemOrderByWithRelationInput | SubItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SubItems.
     */
    cursor?: SubItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubItems.
     */
    skip?: number
    distinct?: SubItemScalarFieldEnum | SubItemScalarFieldEnum[]
  }

  /**
   * SubItem create
   */
  export type SubItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    /**
     * The data needed to create a SubItem.
     */
    data: XOR<SubItemCreateInput, SubItemUncheckedCreateInput>
  }

  /**
   * SubItem createMany
   */
  export type SubItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SubItems.
     */
    data: SubItemCreateManyInput | SubItemCreateManyInput[]
  }

  /**
   * SubItem createManyAndReturn
   */
  export type SubItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SubItems.
     */
    data: SubItemCreateManyInput | SubItemCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SubItem update
   */
  export type SubItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    /**
     * The data needed to update a SubItem.
     */
    data: XOR<SubItemUpdateInput, SubItemUncheckedUpdateInput>
    /**
     * Choose, which SubItem to update.
     */
    where: SubItemWhereUniqueInput
  }

  /**
   * SubItem updateMany
   */
  export type SubItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SubItems.
     */
    data: XOR<SubItemUpdateManyMutationInput, SubItemUncheckedUpdateManyInput>
    /**
     * Filter which SubItems to update
     */
    where?: SubItemWhereInput
  }

  /**
   * SubItem upsert
   */
  export type SubItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    /**
     * The filter to search for the SubItem to update in case it exists.
     */
    where: SubItemWhereUniqueInput
    /**
     * In case the SubItem found by the `where` argument doesn't exist, create a new SubItem with this data.
     */
    create: XOR<SubItemCreateInput, SubItemUncheckedCreateInput>
    /**
     * In case the SubItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SubItemUpdateInput, SubItemUncheckedUpdateInput>
  }

  /**
   * SubItem delete
   */
  export type SubItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    /**
     * Filter which SubItem to delete.
     */
    where: SubItemWhereUniqueInput
  }

  /**
   * SubItem deleteMany
   */
  export type SubItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SubItems to delete
     */
    where?: SubItemWhereInput
  }

  /**
   * SubItem.parties
   */
  export type SubItem$partiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Party
     */
    select?: PartySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PartyInclude<ExtArgs> | null
    where?: PartyWhereInput
    orderBy?: PartyOrderByWithRelationInput | PartyOrderByWithRelationInput[]
    cursor?: PartyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PartyScalarFieldEnum | PartyScalarFieldEnum[]
  }

  /**
   * SubItem.generalRates
   */
  export type SubItem$generalRatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    where?: GeneralRateWhereInput
    orderBy?: GeneralRateOrderByWithRelationInput | GeneralRateOrderByWithRelationInput[]
    cursor?: GeneralRateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GeneralRateScalarFieldEnum | GeneralRateScalarFieldEnum[]
  }

  /**
   * SubItem without action
   */
  export type SubItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
  }


  /**
   * Model GeneralRate
   */

  export type AggregateGeneralRate = {
    _count: GeneralRateCountAggregateOutputType | null
    _avg: GeneralRateAvgAggregateOutputType | null
    _sum: GeneralRateSumAggregateOutputType | null
    _min: GeneralRateMinAggregateOutputType | null
    _max: GeneralRateMaxAggregateOutputType | null
  }

  export type GeneralRateAvgAggregateOutputType = {
    id: number | null
    cityId: number | null
    itemId: number | null
    rentRate: number | null
    laborRate: number | null
    biltyCharges: number | null
    tt: number | null
    subItemId: number | null
  }

  export type GeneralRateSumAggregateOutputType = {
    id: number | null
    cityId: number | null
    itemId: number | null
    rentRate: number | null
    laborRate: number | null
    biltyCharges: number | null
    tt: number | null
    subItemId: number | null
  }

  export type GeneralRateMinAggregateOutputType = {
    id: number | null
    cityId: number | null
    itemId: number | null
    rentRate: number | null
    laborRate: number | null
    biltyCharges: number | null
    tt: number | null
    subItemId: number | null
  }

  export type GeneralRateMaxAggregateOutputType = {
    id: number | null
    cityId: number | null
    itemId: number | null
    rentRate: number | null
    laborRate: number | null
    biltyCharges: number | null
    tt: number | null
    subItemId: number | null
  }

  export type GeneralRateCountAggregateOutputType = {
    id: number
    cityId: number
    itemId: number
    rentRate: number
    laborRate: number
    biltyCharges: number
    tt: number
    subItemId: number
    _all: number
  }


  export type GeneralRateAvgAggregateInputType = {
    id?: true
    cityId?: true
    itemId?: true
    rentRate?: true
    laborRate?: true
    biltyCharges?: true
    tt?: true
    subItemId?: true
  }

  export type GeneralRateSumAggregateInputType = {
    id?: true
    cityId?: true
    itemId?: true
    rentRate?: true
    laborRate?: true
    biltyCharges?: true
    tt?: true
    subItemId?: true
  }

  export type GeneralRateMinAggregateInputType = {
    id?: true
    cityId?: true
    itemId?: true
    rentRate?: true
    laborRate?: true
    biltyCharges?: true
    tt?: true
    subItemId?: true
  }

  export type GeneralRateMaxAggregateInputType = {
    id?: true
    cityId?: true
    itemId?: true
    rentRate?: true
    laborRate?: true
    biltyCharges?: true
    tt?: true
    subItemId?: true
  }

  export type GeneralRateCountAggregateInputType = {
    id?: true
    cityId?: true
    itemId?: true
    rentRate?: true
    laborRate?: true
    biltyCharges?: true
    tt?: true
    subItemId?: true
    _all?: true
  }

  export type GeneralRateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GeneralRate to aggregate.
     */
    where?: GeneralRateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralRates to fetch.
     */
    orderBy?: GeneralRateOrderByWithRelationInput | GeneralRateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GeneralRateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralRates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralRates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GeneralRates
    **/
    _count?: true | GeneralRateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GeneralRateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GeneralRateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GeneralRateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GeneralRateMaxAggregateInputType
  }

  export type GetGeneralRateAggregateType<T extends GeneralRateAggregateArgs> = {
        [P in keyof T & keyof AggregateGeneralRate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGeneralRate[P]>
      : GetScalarType<T[P], AggregateGeneralRate[P]>
  }




  export type GeneralRateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GeneralRateWhereInput
    orderBy?: GeneralRateOrderByWithAggregationInput | GeneralRateOrderByWithAggregationInput[]
    by: GeneralRateScalarFieldEnum[] | GeneralRateScalarFieldEnum
    having?: GeneralRateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GeneralRateCountAggregateInputType | true
    _avg?: GeneralRateAvgAggregateInputType
    _sum?: GeneralRateSumAggregateInputType
    _min?: GeneralRateMinAggregateInputType
    _max?: GeneralRateMaxAggregateInputType
  }

  export type GeneralRateGroupByOutputType = {
    id: number
    cityId: number
    itemId: number
    rentRate: number
    laborRate: number
    biltyCharges: number
    tt: number
    subItemId: number | null
    _count: GeneralRateCountAggregateOutputType | null
    _avg: GeneralRateAvgAggregateOutputType | null
    _sum: GeneralRateSumAggregateOutputType | null
    _min: GeneralRateMinAggregateOutputType | null
    _max: GeneralRateMaxAggregateOutputType | null
  }

  type GetGeneralRateGroupByPayload<T extends GeneralRateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GeneralRateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GeneralRateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GeneralRateGroupByOutputType[P]>
            : GetScalarType<T[P], GeneralRateGroupByOutputType[P]>
        }
      >
    >


  export type GeneralRateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cityId?: boolean
    itemId?: boolean
    rentRate?: boolean
    laborRate?: boolean
    biltyCharges?: boolean
    tt?: boolean
    subItemId?: boolean
    city?: boolean | CityDefaultArgs<ExtArgs>
    item?: boolean | ItemDefaultArgs<ExtArgs>
    subItem?: boolean | GeneralRate$subItemArgs<ExtArgs>
  }, ExtArgs["result"]["generalRate"]>

  export type GeneralRateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cityId?: boolean
    itemId?: boolean
    rentRate?: boolean
    laborRate?: boolean
    biltyCharges?: boolean
    tt?: boolean
    subItemId?: boolean
    city?: boolean | CityDefaultArgs<ExtArgs>
    item?: boolean | ItemDefaultArgs<ExtArgs>
    subItem?: boolean | GeneralRate$subItemArgs<ExtArgs>
  }, ExtArgs["result"]["generalRate"]>

  export type GeneralRateSelectScalar = {
    id?: boolean
    cityId?: boolean
    itemId?: boolean
    rentRate?: boolean
    laborRate?: boolean
    biltyCharges?: boolean
    tt?: boolean
    subItemId?: boolean
  }

  export type GeneralRateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    city?: boolean | CityDefaultArgs<ExtArgs>
    item?: boolean | ItemDefaultArgs<ExtArgs>
    subItem?: boolean | GeneralRate$subItemArgs<ExtArgs>
  }
  export type GeneralRateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    city?: boolean | CityDefaultArgs<ExtArgs>
    item?: boolean | ItemDefaultArgs<ExtArgs>
    subItem?: boolean | GeneralRate$subItemArgs<ExtArgs>
  }

  export type $GeneralRatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GeneralRate"
    objects: {
      city: Prisma.$CityPayload<ExtArgs>
      item: Prisma.$ItemPayload<ExtArgs>
      subItem: Prisma.$SubItemPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      cityId: number
      itemId: number
      rentRate: number
      laborRate: number
      biltyCharges: number
      tt: number
      subItemId: number | null
    }, ExtArgs["result"]["generalRate"]>
    composites: {}
  }

  type GeneralRateGetPayload<S extends boolean | null | undefined | GeneralRateDefaultArgs> = $Result.GetResult<Prisma.$GeneralRatePayload, S>

  type GeneralRateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<GeneralRateFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: GeneralRateCountAggregateInputType | true
    }

  export interface GeneralRateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GeneralRate'], meta: { name: 'GeneralRate' } }
    /**
     * Find zero or one GeneralRate that matches the filter.
     * @param {GeneralRateFindUniqueArgs} args - Arguments to find a GeneralRate
     * @example
     * // Get one GeneralRate
     * const generalRate = await prisma.generalRate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GeneralRateFindUniqueArgs>(args: SelectSubset<T, GeneralRateFindUniqueArgs<ExtArgs>>): Prisma__GeneralRateClient<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one GeneralRate that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {GeneralRateFindUniqueOrThrowArgs} args - Arguments to find a GeneralRate
     * @example
     * // Get one GeneralRate
     * const generalRate = await prisma.generalRate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GeneralRateFindUniqueOrThrowArgs>(args: SelectSubset<T, GeneralRateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GeneralRateClient<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first GeneralRate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralRateFindFirstArgs} args - Arguments to find a GeneralRate
     * @example
     * // Get one GeneralRate
     * const generalRate = await prisma.generalRate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GeneralRateFindFirstArgs>(args?: SelectSubset<T, GeneralRateFindFirstArgs<ExtArgs>>): Prisma__GeneralRateClient<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first GeneralRate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralRateFindFirstOrThrowArgs} args - Arguments to find a GeneralRate
     * @example
     * // Get one GeneralRate
     * const generalRate = await prisma.generalRate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GeneralRateFindFirstOrThrowArgs>(args?: SelectSubset<T, GeneralRateFindFirstOrThrowArgs<ExtArgs>>): Prisma__GeneralRateClient<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more GeneralRates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralRateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GeneralRates
     * const generalRates = await prisma.generalRate.findMany()
     * 
     * // Get first 10 GeneralRates
     * const generalRates = await prisma.generalRate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const generalRateWithIdOnly = await prisma.generalRate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GeneralRateFindManyArgs>(args?: SelectSubset<T, GeneralRateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a GeneralRate.
     * @param {GeneralRateCreateArgs} args - Arguments to create a GeneralRate.
     * @example
     * // Create one GeneralRate
     * const GeneralRate = await prisma.generalRate.create({
     *   data: {
     *     // ... data to create a GeneralRate
     *   }
     * })
     * 
     */
    create<T extends GeneralRateCreateArgs>(args: SelectSubset<T, GeneralRateCreateArgs<ExtArgs>>): Prisma__GeneralRateClient<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many GeneralRates.
     * @param {GeneralRateCreateManyArgs} args - Arguments to create many GeneralRates.
     * @example
     * // Create many GeneralRates
     * const generalRate = await prisma.generalRate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GeneralRateCreateManyArgs>(args?: SelectSubset<T, GeneralRateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GeneralRates and returns the data saved in the database.
     * @param {GeneralRateCreateManyAndReturnArgs} args - Arguments to create many GeneralRates.
     * @example
     * // Create many GeneralRates
     * const generalRate = await prisma.generalRate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GeneralRates and only return the `id`
     * const generalRateWithIdOnly = await prisma.generalRate.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GeneralRateCreateManyAndReturnArgs>(args?: SelectSubset<T, GeneralRateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a GeneralRate.
     * @param {GeneralRateDeleteArgs} args - Arguments to delete one GeneralRate.
     * @example
     * // Delete one GeneralRate
     * const GeneralRate = await prisma.generalRate.delete({
     *   where: {
     *     // ... filter to delete one GeneralRate
     *   }
     * })
     * 
     */
    delete<T extends GeneralRateDeleteArgs>(args: SelectSubset<T, GeneralRateDeleteArgs<ExtArgs>>): Prisma__GeneralRateClient<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one GeneralRate.
     * @param {GeneralRateUpdateArgs} args - Arguments to update one GeneralRate.
     * @example
     * // Update one GeneralRate
     * const generalRate = await prisma.generalRate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GeneralRateUpdateArgs>(args: SelectSubset<T, GeneralRateUpdateArgs<ExtArgs>>): Prisma__GeneralRateClient<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more GeneralRates.
     * @param {GeneralRateDeleteManyArgs} args - Arguments to filter GeneralRates to delete.
     * @example
     * // Delete a few GeneralRates
     * const { count } = await prisma.generalRate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GeneralRateDeleteManyArgs>(args?: SelectSubset<T, GeneralRateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GeneralRates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralRateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GeneralRates
     * const generalRate = await prisma.generalRate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GeneralRateUpdateManyArgs>(args: SelectSubset<T, GeneralRateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one GeneralRate.
     * @param {GeneralRateUpsertArgs} args - Arguments to update or create a GeneralRate.
     * @example
     * // Update or create a GeneralRate
     * const generalRate = await prisma.generalRate.upsert({
     *   create: {
     *     // ... data to create a GeneralRate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GeneralRate we want to update
     *   }
     * })
     */
    upsert<T extends GeneralRateUpsertArgs>(args: SelectSubset<T, GeneralRateUpsertArgs<ExtArgs>>): Prisma__GeneralRateClient<$Result.GetResult<Prisma.$GeneralRatePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of GeneralRates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralRateCountArgs} args - Arguments to filter GeneralRates to count.
     * @example
     * // Count the number of GeneralRates
     * const count = await prisma.generalRate.count({
     *   where: {
     *     // ... the filter for the GeneralRates we want to count
     *   }
     * })
    **/
    count<T extends GeneralRateCountArgs>(
      args?: Subset<T, GeneralRateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GeneralRateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GeneralRate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralRateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends GeneralRateAggregateArgs>(args: Subset<T, GeneralRateAggregateArgs>): Prisma.PrismaPromise<GetGeneralRateAggregateType<T>>

    /**
     * Group by GeneralRate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralRateGroupByArgs} args - Group by arguments.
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
      T extends GeneralRateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GeneralRateGroupByArgs['orderBy'] }
        : { orderBy?: GeneralRateGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, GeneralRateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGeneralRateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GeneralRate model
   */
  readonly fields: GeneralRateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GeneralRate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GeneralRateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    city<T extends CityDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CityDefaultArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    item<T extends ItemDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ItemDefaultArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    subItem<T extends GeneralRate$subItemArgs<ExtArgs> = {}>(args?: Subset<T, GeneralRate$subItemArgs<ExtArgs>>): Prisma__SubItemClient<$Result.GetResult<Prisma.$SubItemPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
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
   * Fields of the GeneralRate model
   */ 
  interface GeneralRateFieldRefs {
    readonly id: FieldRef<"GeneralRate", 'Int'>
    readonly cityId: FieldRef<"GeneralRate", 'Int'>
    readonly itemId: FieldRef<"GeneralRate", 'Int'>
    readonly rentRate: FieldRef<"GeneralRate", 'Int'>
    readonly laborRate: FieldRef<"GeneralRate", 'Int'>
    readonly biltyCharges: FieldRef<"GeneralRate", 'Int'>
    readonly tt: FieldRef<"GeneralRate", 'Int'>
    readonly subItemId: FieldRef<"GeneralRate", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * GeneralRate findUnique
   */
  export type GeneralRateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    /**
     * Filter, which GeneralRate to fetch.
     */
    where: GeneralRateWhereUniqueInput
  }

  /**
   * GeneralRate findUniqueOrThrow
   */
  export type GeneralRateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    /**
     * Filter, which GeneralRate to fetch.
     */
    where: GeneralRateWhereUniqueInput
  }

  /**
   * GeneralRate findFirst
   */
  export type GeneralRateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    /**
     * Filter, which GeneralRate to fetch.
     */
    where?: GeneralRateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralRates to fetch.
     */
    orderBy?: GeneralRateOrderByWithRelationInput | GeneralRateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GeneralRates.
     */
    cursor?: GeneralRateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralRates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralRates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GeneralRates.
     */
    distinct?: GeneralRateScalarFieldEnum | GeneralRateScalarFieldEnum[]
  }

  /**
   * GeneralRate findFirstOrThrow
   */
  export type GeneralRateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    /**
     * Filter, which GeneralRate to fetch.
     */
    where?: GeneralRateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralRates to fetch.
     */
    orderBy?: GeneralRateOrderByWithRelationInput | GeneralRateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GeneralRates.
     */
    cursor?: GeneralRateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralRates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralRates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GeneralRates.
     */
    distinct?: GeneralRateScalarFieldEnum | GeneralRateScalarFieldEnum[]
  }

  /**
   * GeneralRate findMany
   */
  export type GeneralRateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    /**
     * Filter, which GeneralRates to fetch.
     */
    where?: GeneralRateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralRates to fetch.
     */
    orderBy?: GeneralRateOrderByWithRelationInput | GeneralRateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GeneralRates.
     */
    cursor?: GeneralRateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralRates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralRates.
     */
    skip?: number
    distinct?: GeneralRateScalarFieldEnum | GeneralRateScalarFieldEnum[]
  }

  /**
   * GeneralRate create
   */
  export type GeneralRateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    /**
     * The data needed to create a GeneralRate.
     */
    data: XOR<GeneralRateCreateInput, GeneralRateUncheckedCreateInput>
  }

  /**
   * GeneralRate createMany
   */
  export type GeneralRateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GeneralRates.
     */
    data: GeneralRateCreateManyInput | GeneralRateCreateManyInput[]
  }

  /**
   * GeneralRate createManyAndReturn
   */
  export type GeneralRateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many GeneralRates.
     */
    data: GeneralRateCreateManyInput | GeneralRateCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GeneralRate update
   */
  export type GeneralRateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    /**
     * The data needed to update a GeneralRate.
     */
    data: XOR<GeneralRateUpdateInput, GeneralRateUncheckedUpdateInput>
    /**
     * Choose, which GeneralRate to update.
     */
    where: GeneralRateWhereUniqueInput
  }

  /**
   * GeneralRate updateMany
   */
  export type GeneralRateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GeneralRates.
     */
    data: XOR<GeneralRateUpdateManyMutationInput, GeneralRateUncheckedUpdateManyInput>
    /**
     * Filter which GeneralRates to update
     */
    where?: GeneralRateWhereInput
  }

  /**
   * GeneralRate upsert
   */
  export type GeneralRateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    /**
     * The filter to search for the GeneralRate to update in case it exists.
     */
    where: GeneralRateWhereUniqueInput
    /**
     * In case the GeneralRate found by the `where` argument doesn't exist, create a new GeneralRate with this data.
     */
    create: XOR<GeneralRateCreateInput, GeneralRateUncheckedCreateInput>
    /**
     * In case the GeneralRate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GeneralRateUpdateInput, GeneralRateUncheckedUpdateInput>
  }

  /**
   * GeneralRate delete
   */
  export type GeneralRateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
    /**
     * Filter which GeneralRate to delete.
     */
    where: GeneralRateWhereUniqueInput
  }

  /**
   * GeneralRate deleteMany
   */
  export type GeneralRateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GeneralRates to delete
     */
    where?: GeneralRateWhereInput
  }

  /**
   * GeneralRate.subItem
   */
  export type GeneralRate$subItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubItem
     */
    select?: SubItemSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubItemInclude<ExtArgs> | null
    where?: SubItemWhereInput
  }

  /**
   * GeneralRate without action
   */
  export type GeneralRateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralRate
     */
    select?: GeneralRateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralRateInclude<ExtArgs> | null
  }


  /**
   * Model RateHistory
   */

  export type AggregateRateHistory = {
    _count: RateHistoryCountAggregateOutputType | null
    _avg: RateHistoryAvgAggregateOutputType | null
    _sum: RateHistorySumAggregateOutputType | null
    _min: RateHistoryMinAggregateOutputType | null
    _max: RateHistoryMaxAggregateOutputType | null
  }

  export type RateHistoryAvgAggregateOutputType = {
    id: number | null
    itemId: number | null
    cityId: number | null
    partyId: number | null
    oldRent: number | null
    newRent: number | null
    oldLabor: number | null
    newLabor: number | null
  }

  export type RateHistorySumAggregateOutputType = {
    id: number | null
    itemId: number | null
    cityId: number | null
    partyId: number | null
    oldRent: number | null
    newRent: number | null
    oldLabor: number | null
    newLabor: number | null
  }

  export type RateHistoryMinAggregateOutputType = {
    id: number | null
    itemId: number | null
    cityId: number | null
    partyId: number | null
    oldRent: number | null
    newRent: number | null
    oldLabor: number | null
    newLabor: number | null
    changedBy: string | null
    createdAt: Date | null
  }

  export type RateHistoryMaxAggregateOutputType = {
    id: number | null
    itemId: number | null
    cityId: number | null
    partyId: number | null
    oldRent: number | null
    newRent: number | null
    oldLabor: number | null
    newLabor: number | null
    changedBy: string | null
    createdAt: Date | null
  }

  export type RateHistoryCountAggregateOutputType = {
    id: number
    itemId: number
    cityId: number
    partyId: number
    oldRent: number
    newRent: number
    oldLabor: number
    newLabor: number
    changedBy: number
    createdAt: number
    _all: number
  }


  export type RateHistoryAvgAggregateInputType = {
    id?: true
    itemId?: true
    cityId?: true
    partyId?: true
    oldRent?: true
    newRent?: true
    oldLabor?: true
    newLabor?: true
  }

  export type RateHistorySumAggregateInputType = {
    id?: true
    itemId?: true
    cityId?: true
    partyId?: true
    oldRent?: true
    newRent?: true
    oldLabor?: true
    newLabor?: true
  }

  export type RateHistoryMinAggregateInputType = {
    id?: true
    itemId?: true
    cityId?: true
    partyId?: true
    oldRent?: true
    newRent?: true
    oldLabor?: true
    newLabor?: true
    changedBy?: true
    createdAt?: true
  }

  export type RateHistoryMaxAggregateInputType = {
    id?: true
    itemId?: true
    cityId?: true
    partyId?: true
    oldRent?: true
    newRent?: true
    oldLabor?: true
    newLabor?: true
    changedBy?: true
    createdAt?: true
  }

  export type RateHistoryCountAggregateInputType = {
    id?: true
    itemId?: true
    cityId?: true
    partyId?: true
    oldRent?: true
    newRent?: true
    oldLabor?: true
    newLabor?: true
    changedBy?: true
    createdAt?: true
    _all?: true
  }

  export type RateHistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RateHistory to aggregate.
     */
    where?: RateHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RateHistories to fetch.
     */
    orderBy?: RateHistoryOrderByWithRelationInput | RateHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RateHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RateHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RateHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RateHistories
    **/
    _count?: true | RateHistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RateHistoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RateHistorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RateHistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RateHistoryMaxAggregateInputType
  }

  export type GetRateHistoryAggregateType<T extends RateHistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateRateHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRateHistory[P]>
      : GetScalarType<T[P], AggregateRateHistory[P]>
  }




  export type RateHistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RateHistoryWhereInput
    orderBy?: RateHistoryOrderByWithAggregationInput | RateHistoryOrderByWithAggregationInput[]
    by: RateHistoryScalarFieldEnum[] | RateHistoryScalarFieldEnum
    having?: RateHistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RateHistoryCountAggregateInputType | true
    _avg?: RateHistoryAvgAggregateInputType
    _sum?: RateHistorySumAggregateInputType
    _min?: RateHistoryMinAggregateInputType
    _max?: RateHistoryMaxAggregateInputType
  }

  export type RateHistoryGroupByOutputType = {
    id: number
    itemId: number
    cityId: number
    partyId: number | null
    oldRent: number
    newRent: number
    oldLabor: number
    newLabor: number
    changedBy: string
    createdAt: Date
    _count: RateHistoryCountAggregateOutputType | null
    _avg: RateHistoryAvgAggregateOutputType | null
    _sum: RateHistorySumAggregateOutputType | null
    _min: RateHistoryMinAggregateOutputType | null
    _max: RateHistoryMaxAggregateOutputType | null
  }

  type GetRateHistoryGroupByPayload<T extends RateHistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RateHistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RateHistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RateHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], RateHistoryGroupByOutputType[P]>
        }
      >
    >


  export type RateHistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    itemId?: boolean
    cityId?: boolean
    partyId?: boolean
    oldRent?: boolean
    newRent?: boolean
    oldLabor?: boolean
    newLabor?: boolean
    changedBy?: boolean
    createdAt?: boolean
    item?: boolean | ItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rateHistory"]>

  export type RateHistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    itemId?: boolean
    cityId?: boolean
    partyId?: boolean
    oldRent?: boolean
    newRent?: boolean
    oldLabor?: boolean
    newLabor?: boolean
    changedBy?: boolean
    createdAt?: boolean
    item?: boolean | ItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rateHistory"]>

  export type RateHistorySelectScalar = {
    id?: boolean
    itemId?: boolean
    cityId?: boolean
    partyId?: boolean
    oldRent?: boolean
    newRent?: boolean
    oldLabor?: boolean
    newLabor?: boolean
    changedBy?: boolean
    createdAt?: boolean
  }

  export type RateHistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    item?: boolean | ItemDefaultArgs<ExtArgs>
  }
  export type RateHistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    item?: boolean | ItemDefaultArgs<ExtArgs>
  }

  export type $RateHistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RateHistory"
    objects: {
      item: Prisma.$ItemPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      itemId: number
      cityId: number
      partyId: number | null
      oldRent: number
      newRent: number
      oldLabor: number
      newLabor: number
      changedBy: string
      createdAt: Date
    }, ExtArgs["result"]["rateHistory"]>
    composites: {}
  }

  type RateHistoryGetPayload<S extends boolean | null | undefined | RateHistoryDefaultArgs> = $Result.GetResult<Prisma.$RateHistoryPayload, S>

  type RateHistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RateHistoryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RateHistoryCountAggregateInputType | true
    }

  export interface RateHistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RateHistory'], meta: { name: 'RateHistory' } }
    /**
     * Find zero or one RateHistory that matches the filter.
     * @param {RateHistoryFindUniqueArgs} args - Arguments to find a RateHistory
     * @example
     * // Get one RateHistory
     * const rateHistory = await prisma.rateHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RateHistoryFindUniqueArgs>(args: SelectSubset<T, RateHistoryFindUniqueArgs<ExtArgs>>): Prisma__RateHistoryClient<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RateHistory that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RateHistoryFindUniqueOrThrowArgs} args - Arguments to find a RateHistory
     * @example
     * // Get one RateHistory
     * const rateHistory = await prisma.rateHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RateHistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, RateHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RateHistoryClient<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RateHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateHistoryFindFirstArgs} args - Arguments to find a RateHistory
     * @example
     * // Get one RateHistory
     * const rateHistory = await prisma.rateHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RateHistoryFindFirstArgs>(args?: SelectSubset<T, RateHistoryFindFirstArgs<ExtArgs>>): Prisma__RateHistoryClient<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RateHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateHistoryFindFirstOrThrowArgs} args - Arguments to find a RateHistory
     * @example
     * // Get one RateHistory
     * const rateHistory = await prisma.rateHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RateHistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, RateHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__RateHistoryClient<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RateHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RateHistories
     * const rateHistories = await prisma.rateHistory.findMany()
     * 
     * // Get first 10 RateHistories
     * const rateHistories = await prisma.rateHistory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rateHistoryWithIdOnly = await prisma.rateHistory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RateHistoryFindManyArgs>(args?: SelectSubset<T, RateHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RateHistory.
     * @param {RateHistoryCreateArgs} args - Arguments to create a RateHistory.
     * @example
     * // Create one RateHistory
     * const RateHistory = await prisma.rateHistory.create({
     *   data: {
     *     // ... data to create a RateHistory
     *   }
     * })
     * 
     */
    create<T extends RateHistoryCreateArgs>(args: SelectSubset<T, RateHistoryCreateArgs<ExtArgs>>): Prisma__RateHistoryClient<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RateHistories.
     * @param {RateHistoryCreateManyArgs} args - Arguments to create many RateHistories.
     * @example
     * // Create many RateHistories
     * const rateHistory = await prisma.rateHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RateHistoryCreateManyArgs>(args?: SelectSubset<T, RateHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RateHistories and returns the data saved in the database.
     * @param {RateHistoryCreateManyAndReturnArgs} args - Arguments to create many RateHistories.
     * @example
     * // Create many RateHistories
     * const rateHistory = await prisma.rateHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RateHistories and only return the `id`
     * const rateHistoryWithIdOnly = await prisma.rateHistory.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RateHistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, RateHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RateHistory.
     * @param {RateHistoryDeleteArgs} args - Arguments to delete one RateHistory.
     * @example
     * // Delete one RateHistory
     * const RateHistory = await prisma.rateHistory.delete({
     *   where: {
     *     // ... filter to delete one RateHistory
     *   }
     * })
     * 
     */
    delete<T extends RateHistoryDeleteArgs>(args: SelectSubset<T, RateHistoryDeleteArgs<ExtArgs>>): Prisma__RateHistoryClient<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RateHistory.
     * @param {RateHistoryUpdateArgs} args - Arguments to update one RateHistory.
     * @example
     * // Update one RateHistory
     * const rateHistory = await prisma.rateHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RateHistoryUpdateArgs>(args: SelectSubset<T, RateHistoryUpdateArgs<ExtArgs>>): Prisma__RateHistoryClient<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RateHistories.
     * @param {RateHistoryDeleteManyArgs} args - Arguments to filter RateHistories to delete.
     * @example
     * // Delete a few RateHistories
     * const { count } = await prisma.rateHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RateHistoryDeleteManyArgs>(args?: SelectSubset<T, RateHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RateHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RateHistories
     * const rateHistory = await prisma.rateHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RateHistoryUpdateManyArgs>(args: SelectSubset<T, RateHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RateHistory.
     * @param {RateHistoryUpsertArgs} args - Arguments to update or create a RateHistory.
     * @example
     * // Update or create a RateHistory
     * const rateHistory = await prisma.rateHistory.upsert({
     *   create: {
     *     // ... data to create a RateHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RateHistory we want to update
     *   }
     * })
     */
    upsert<T extends RateHistoryUpsertArgs>(args: SelectSubset<T, RateHistoryUpsertArgs<ExtArgs>>): Prisma__RateHistoryClient<$Result.GetResult<Prisma.$RateHistoryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RateHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateHistoryCountArgs} args - Arguments to filter RateHistories to count.
     * @example
     * // Count the number of RateHistories
     * const count = await prisma.rateHistory.count({
     *   where: {
     *     // ... the filter for the RateHistories we want to count
     *   }
     * })
    **/
    count<T extends RateHistoryCountArgs>(
      args?: Subset<T, RateHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RateHistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RateHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RateHistoryAggregateArgs>(args: Subset<T, RateHistoryAggregateArgs>): Prisma.PrismaPromise<GetRateHistoryAggregateType<T>>

    /**
     * Group by RateHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateHistoryGroupByArgs} args - Group by arguments.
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
      T extends RateHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RateHistoryGroupByArgs['orderBy'] }
        : { orderBy?: RateHistoryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RateHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRateHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RateHistory model
   */
  readonly fields: RateHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RateHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RateHistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    item<T extends ItemDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ItemDefaultArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the RateHistory model
   */ 
  interface RateHistoryFieldRefs {
    readonly id: FieldRef<"RateHistory", 'Int'>
    readonly itemId: FieldRef<"RateHistory", 'Int'>
    readonly cityId: FieldRef<"RateHistory", 'Int'>
    readonly partyId: FieldRef<"RateHistory", 'Int'>
    readonly oldRent: FieldRef<"RateHistory", 'Int'>
    readonly newRent: FieldRef<"RateHistory", 'Int'>
    readonly oldLabor: FieldRef<"RateHistory", 'Int'>
    readonly newLabor: FieldRef<"RateHistory", 'Int'>
    readonly changedBy: FieldRef<"RateHistory", 'String'>
    readonly createdAt: FieldRef<"RateHistory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RateHistory findUnique
   */
  export type RateHistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
    /**
     * Filter, which RateHistory to fetch.
     */
    where: RateHistoryWhereUniqueInput
  }

  /**
   * RateHistory findUniqueOrThrow
   */
  export type RateHistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
    /**
     * Filter, which RateHistory to fetch.
     */
    where: RateHistoryWhereUniqueInput
  }

  /**
   * RateHistory findFirst
   */
  export type RateHistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
    /**
     * Filter, which RateHistory to fetch.
     */
    where?: RateHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RateHistories to fetch.
     */
    orderBy?: RateHistoryOrderByWithRelationInput | RateHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RateHistories.
     */
    cursor?: RateHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RateHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RateHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RateHistories.
     */
    distinct?: RateHistoryScalarFieldEnum | RateHistoryScalarFieldEnum[]
  }

  /**
   * RateHistory findFirstOrThrow
   */
  export type RateHistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
    /**
     * Filter, which RateHistory to fetch.
     */
    where?: RateHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RateHistories to fetch.
     */
    orderBy?: RateHistoryOrderByWithRelationInput | RateHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RateHistories.
     */
    cursor?: RateHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RateHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RateHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RateHistories.
     */
    distinct?: RateHistoryScalarFieldEnum | RateHistoryScalarFieldEnum[]
  }

  /**
   * RateHistory findMany
   */
  export type RateHistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
    /**
     * Filter, which RateHistories to fetch.
     */
    where?: RateHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RateHistories to fetch.
     */
    orderBy?: RateHistoryOrderByWithRelationInput | RateHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RateHistories.
     */
    cursor?: RateHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RateHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RateHistories.
     */
    skip?: number
    distinct?: RateHistoryScalarFieldEnum | RateHistoryScalarFieldEnum[]
  }

  /**
   * RateHistory create
   */
  export type RateHistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a RateHistory.
     */
    data: XOR<RateHistoryCreateInput, RateHistoryUncheckedCreateInput>
  }

  /**
   * RateHistory createMany
   */
  export type RateHistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RateHistories.
     */
    data: RateHistoryCreateManyInput | RateHistoryCreateManyInput[]
  }

  /**
   * RateHistory createManyAndReturn
   */
  export type RateHistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RateHistories.
     */
    data: RateHistoryCreateManyInput | RateHistoryCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RateHistory update
   */
  export type RateHistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a RateHistory.
     */
    data: XOR<RateHistoryUpdateInput, RateHistoryUncheckedUpdateInput>
    /**
     * Choose, which RateHistory to update.
     */
    where: RateHistoryWhereUniqueInput
  }

  /**
   * RateHistory updateMany
   */
  export type RateHistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RateHistories.
     */
    data: XOR<RateHistoryUpdateManyMutationInput, RateHistoryUncheckedUpdateManyInput>
    /**
     * Filter which RateHistories to update
     */
    where?: RateHistoryWhereInput
  }

  /**
   * RateHistory upsert
   */
  export type RateHistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the RateHistory to update in case it exists.
     */
    where: RateHistoryWhereUniqueInput
    /**
     * In case the RateHistory found by the `where` argument doesn't exist, create a new RateHistory with this data.
     */
    create: XOR<RateHistoryCreateInput, RateHistoryUncheckedCreateInput>
    /**
     * In case the RateHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RateHistoryUpdateInput, RateHistoryUncheckedUpdateInput>
  }

  /**
   * RateHistory delete
   */
  export type RateHistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
    /**
     * Filter which RateHistory to delete.
     */
    where: RateHistoryWhereUniqueInput
  }

  /**
   * RateHistory deleteMany
   */
  export type RateHistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RateHistories to delete
     */
    where?: RateHistoryWhereInput
  }

  /**
   * RateHistory without action
   */
  export type RateHistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RateHistory
     */
    select?: RateHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateHistoryInclude<ExtArgs> | null
  }


  /**
   * Model Voucher
   */

  export type AggregateVoucher = {
    _count: VoucherCountAggregateOutputType | null
    _avg: VoucherAvgAggregateOutputType | null
    _sum: VoucherSumAggregateOutputType | null
    _min: VoucherMinAggregateOutputType | null
    _max: VoucherMaxAggregateOutputType | null
  }

  export type VoucherAvgAggregateOutputType = {
    id: number | null
    cityId: number | null
    totalRent: number | null
    totalLabor: number | null
    totalBiltyCharges: number | null
    totalTt: number | null
    totalAdvance: number | null
    totalCommission: number | null
    deliveryCharges: number | null
    laborTip: number | null
    vehicleRent: number | null
    grandTotal: number | null
  }

  export type VoucherSumAggregateOutputType = {
    id: number | null
    cityId: number | null
    totalRent: number | null
    totalLabor: number | null
    totalBiltyCharges: number | null
    totalTt: number | null
    totalAdvance: number | null
    totalCommission: number | null
    deliveryCharges: number | null
    laborTip: number | null
    vehicleRent: number | null
    grandTotal: number | null
  }

  export type VoucherMinAggregateOutputType = {
    id: number | null
    voucherDate: Date | null
    vehicleNumber: string | null
    driverName: string | null
    cityId: number | null
    status: string | null
    isPaid: boolean | null
    totalRent: number | null
    totalLabor: number | null
    totalBiltyCharges: number | null
    totalTt: number | null
    totalAdvance: number | null
    totalCommission: number | null
    deliveryCharges: number | null
    laborTip: number | null
    vehicleRent: number | null
    grandTotal: number | null
    cancelReason: string | null
    dayClosedAt: Date | null
    createdAt: Date | null
  }

  export type VoucherMaxAggregateOutputType = {
    id: number | null
    voucherDate: Date | null
    vehicleNumber: string | null
    driverName: string | null
    cityId: number | null
    status: string | null
    isPaid: boolean | null
    totalRent: number | null
    totalLabor: number | null
    totalBiltyCharges: number | null
    totalTt: number | null
    totalAdvance: number | null
    totalCommission: number | null
    deliveryCharges: number | null
    laborTip: number | null
    vehicleRent: number | null
    grandTotal: number | null
    cancelReason: string | null
    dayClosedAt: Date | null
    createdAt: Date | null
  }

  export type VoucherCountAggregateOutputType = {
    id: number
    voucherDate: number
    vehicleNumber: number
    driverName: number
    cityId: number
    status: number
    isPaid: number
    totalRent: number
    totalLabor: number
    totalBiltyCharges: number
    totalTt: number
    totalAdvance: number
    totalCommission: number
    deliveryCharges: number
    laborTip: number
    vehicleRent: number
    grandTotal: number
    cancelReason: number
    dayClosedAt: number
    createdAt: number
    _all: number
  }


  export type VoucherAvgAggregateInputType = {
    id?: true
    cityId?: true
    totalRent?: true
    totalLabor?: true
    totalBiltyCharges?: true
    totalTt?: true
    totalAdvance?: true
    totalCommission?: true
    deliveryCharges?: true
    laborTip?: true
    vehicleRent?: true
    grandTotal?: true
  }

  export type VoucherSumAggregateInputType = {
    id?: true
    cityId?: true
    totalRent?: true
    totalLabor?: true
    totalBiltyCharges?: true
    totalTt?: true
    totalAdvance?: true
    totalCommission?: true
    deliveryCharges?: true
    laborTip?: true
    vehicleRent?: true
    grandTotal?: true
  }

  export type VoucherMinAggregateInputType = {
    id?: true
    voucherDate?: true
    vehicleNumber?: true
    driverName?: true
    cityId?: true
    status?: true
    isPaid?: true
    totalRent?: true
    totalLabor?: true
    totalBiltyCharges?: true
    totalTt?: true
    totalAdvance?: true
    totalCommission?: true
    deliveryCharges?: true
    laborTip?: true
    vehicleRent?: true
    grandTotal?: true
    cancelReason?: true
    dayClosedAt?: true
    createdAt?: true
  }

  export type VoucherMaxAggregateInputType = {
    id?: true
    voucherDate?: true
    vehicleNumber?: true
    driverName?: true
    cityId?: true
    status?: true
    isPaid?: true
    totalRent?: true
    totalLabor?: true
    totalBiltyCharges?: true
    totalTt?: true
    totalAdvance?: true
    totalCommission?: true
    deliveryCharges?: true
    laborTip?: true
    vehicleRent?: true
    grandTotal?: true
    cancelReason?: true
    dayClosedAt?: true
    createdAt?: true
  }

  export type VoucherCountAggregateInputType = {
    id?: true
    voucherDate?: true
    vehicleNumber?: true
    driverName?: true
    cityId?: true
    status?: true
    isPaid?: true
    totalRent?: true
    totalLabor?: true
    totalBiltyCharges?: true
    totalTt?: true
    totalAdvance?: true
    totalCommission?: true
    deliveryCharges?: true
    laborTip?: true
    vehicleRent?: true
    grandTotal?: true
    cancelReason?: true
    dayClosedAt?: true
    createdAt?: true
    _all?: true
  }

  export type VoucherAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Voucher to aggregate.
     */
    where?: VoucherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vouchers to fetch.
     */
    orderBy?: VoucherOrderByWithRelationInput | VoucherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VoucherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vouchers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vouchers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Vouchers
    **/
    _count?: true | VoucherCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VoucherAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VoucherSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VoucherMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VoucherMaxAggregateInputType
  }

  export type GetVoucherAggregateType<T extends VoucherAggregateArgs> = {
        [P in keyof T & keyof AggregateVoucher]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVoucher[P]>
      : GetScalarType<T[P], AggregateVoucher[P]>
  }




  export type VoucherGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoucherWhereInput
    orderBy?: VoucherOrderByWithAggregationInput | VoucherOrderByWithAggregationInput[]
    by: VoucherScalarFieldEnum[] | VoucherScalarFieldEnum
    having?: VoucherScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VoucherCountAggregateInputType | true
    _avg?: VoucherAvgAggregateInputType
    _sum?: VoucherSumAggregateInputType
    _min?: VoucherMinAggregateInputType
    _max?: VoucherMaxAggregateInputType
  }

  export type VoucherGroupByOutputType = {
    id: number
    voucherDate: Date
    vehicleNumber: string
    driverName: string | null
    cityId: number
    status: string
    isPaid: boolean
    totalRent: number
    totalLabor: number
    totalBiltyCharges: number
    totalTt: number
    totalAdvance: number
    totalCommission: number
    deliveryCharges: number
    laborTip: number
    vehicleRent: number
    grandTotal: number
    cancelReason: string | null
    dayClosedAt: Date | null
    createdAt: Date
    _count: VoucherCountAggregateOutputType | null
    _avg: VoucherAvgAggregateOutputType | null
    _sum: VoucherSumAggregateOutputType | null
    _min: VoucherMinAggregateOutputType | null
    _max: VoucherMaxAggregateOutputType | null
  }

  type GetVoucherGroupByPayload<T extends VoucherGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VoucherGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VoucherGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VoucherGroupByOutputType[P]>
            : GetScalarType<T[P], VoucherGroupByOutputType[P]>
        }
      >
    >


  export type VoucherSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    voucherDate?: boolean
    vehicleNumber?: boolean
    driverName?: boolean
    cityId?: boolean
    status?: boolean
    isPaid?: boolean
    totalRent?: boolean
    totalLabor?: boolean
    totalBiltyCharges?: boolean
    totalTt?: boolean
    totalAdvance?: boolean
    totalCommission?: boolean
    deliveryCharges?: boolean
    laborTip?: boolean
    vehicleRent?: boolean
    grandTotal?: boolean
    cancelReason?: boolean
    dayClosedAt?: boolean
    createdAt?: boolean
    city?: boolean | CityDefaultArgs<ExtArgs>
    bilties?: boolean | Voucher$biltiesArgs<ExtArgs>
    cashRecovery?: boolean | Voucher$cashRecoveryArgs<ExtArgs>
    _count?: boolean | VoucherCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["voucher"]>

  export type VoucherSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    voucherDate?: boolean
    vehicleNumber?: boolean
    driverName?: boolean
    cityId?: boolean
    status?: boolean
    isPaid?: boolean
    totalRent?: boolean
    totalLabor?: boolean
    totalBiltyCharges?: boolean
    totalTt?: boolean
    totalAdvance?: boolean
    totalCommission?: boolean
    deliveryCharges?: boolean
    laborTip?: boolean
    vehicleRent?: boolean
    grandTotal?: boolean
    cancelReason?: boolean
    dayClosedAt?: boolean
    createdAt?: boolean
    city?: boolean | CityDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["voucher"]>

  export type VoucherSelectScalar = {
    id?: boolean
    voucherDate?: boolean
    vehicleNumber?: boolean
    driverName?: boolean
    cityId?: boolean
    status?: boolean
    isPaid?: boolean
    totalRent?: boolean
    totalLabor?: boolean
    totalBiltyCharges?: boolean
    totalTt?: boolean
    totalAdvance?: boolean
    totalCommission?: boolean
    deliveryCharges?: boolean
    laborTip?: boolean
    vehicleRent?: boolean
    grandTotal?: boolean
    cancelReason?: boolean
    dayClosedAt?: boolean
    createdAt?: boolean
  }

  export type VoucherInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    city?: boolean | CityDefaultArgs<ExtArgs>
    bilties?: boolean | Voucher$biltiesArgs<ExtArgs>
    cashRecovery?: boolean | Voucher$cashRecoveryArgs<ExtArgs>
    _count?: boolean | VoucherCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VoucherIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    city?: boolean | CityDefaultArgs<ExtArgs>
  }

  export type $VoucherPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Voucher"
    objects: {
      city: Prisma.$CityPayload<ExtArgs>
      bilties: Prisma.$BiltyPayload<ExtArgs>[]
      cashRecovery: Prisma.$CashRecoveryPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      voucherDate: Date
      vehicleNumber: string
      driverName: string | null
      cityId: number
      status: string
      isPaid: boolean
      totalRent: number
      totalLabor: number
      totalBiltyCharges: number
      totalTt: number
      totalAdvance: number
      totalCommission: number
      deliveryCharges: number
      laborTip: number
      vehicleRent: number
      grandTotal: number
      cancelReason: string | null
      dayClosedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["voucher"]>
    composites: {}
  }

  type VoucherGetPayload<S extends boolean | null | undefined | VoucherDefaultArgs> = $Result.GetResult<Prisma.$VoucherPayload, S>

  type VoucherCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<VoucherFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: VoucherCountAggregateInputType | true
    }

  export interface VoucherDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Voucher'], meta: { name: 'Voucher' } }
    /**
     * Find zero or one Voucher that matches the filter.
     * @param {VoucherFindUniqueArgs} args - Arguments to find a Voucher
     * @example
     * // Get one Voucher
     * const voucher = await prisma.voucher.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VoucherFindUniqueArgs>(args: SelectSubset<T, VoucherFindUniqueArgs<ExtArgs>>): Prisma__VoucherClient<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Voucher that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {VoucherFindUniqueOrThrowArgs} args - Arguments to find a Voucher
     * @example
     * // Get one Voucher
     * const voucher = await prisma.voucher.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VoucherFindUniqueOrThrowArgs>(args: SelectSubset<T, VoucherFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VoucherClient<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Voucher that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoucherFindFirstArgs} args - Arguments to find a Voucher
     * @example
     * // Get one Voucher
     * const voucher = await prisma.voucher.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VoucherFindFirstArgs>(args?: SelectSubset<T, VoucherFindFirstArgs<ExtArgs>>): Prisma__VoucherClient<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Voucher that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoucherFindFirstOrThrowArgs} args - Arguments to find a Voucher
     * @example
     * // Get one Voucher
     * const voucher = await prisma.voucher.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VoucherFindFirstOrThrowArgs>(args?: SelectSubset<T, VoucherFindFirstOrThrowArgs<ExtArgs>>): Prisma__VoucherClient<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Vouchers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoucherFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Vouchers
     * const vouchers = await prisma.voucher.findMany()
     * 
     * // Get first 10 Vouchers
     * const vouchers = await prisma.voucher.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const voucherWithIdOnly = await prisma.voucher.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VoucherFindManyArgs>(args?: SelectSubset<T, VoucherFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Voucher.
     * @param {VoucherCreateArgs} args - Arguments to create a Voucher.
     * @example
     * // Create one Voucher
     * const Voucher = await prisma.voucher.create({
     *   data: {
     *     // ... data to create a Voucher
     *   }
     * })
     * 
     */
    create<T extends VoucherCreateArgs>(args: SelectSubset<T, VoucherCreateArgs<ExtArgs>>): Prisma__VoucherClient<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Vouchers.
     * @param {VoucherCreateManyArgs} args - Arguments to create many Vouchers.
     * @example
     * // Create many Vouchers
     * const voucher = await prisma.voucher.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VoucherCreateManyArgs>(args?: SelectSubset<T, VoucherCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Vouchers and returns the data saved in the database.
     * @param {VoucherCreateManyAndReturnArgs} args - Arguments to create many Vouchers.
     * @example
     * // Create many Vouchers
     * const voucher = await prisma.voucher.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Vouchers and only return the `id`
     * const voucherWithIdOnly = await prisma.voucher.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VoucherCreateManyAndReturnArgs>(args?: SelectSubset<T, VoucherCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Voucher.
     * @param {VoucherDeleteArgs} args - Arguments to delete one Voucher.
     * @example
     * // Delete one Voucher
     * const Voucher = await prisma.voucher.delete({
     *   where: {
     *     // ... filter to delete one Voucher
     *   }
     * })
     * 
     */
    delete<T extends VoucherDeleteArgs>(args: SelectSubset<T, VoucherDeleteArgs<ExtArgs>>): Prisma__VoucherClient<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Voucher.
     * @param {VoucherUpdateArgs} args - Arguments to update one Voucher.
     * @example
     * // Update one Voucher
     * const voucher = await prisma.voucher.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VoucherUpdateArgs>(args: SelectSubset<T, VoucherUpdateArgs<ExtArgs>>): Prisma__VoucherClient<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Vouchers.
     * @param {VoucherDeleteManyArgs} args - Arguments to filter Vouchers to delete.
     * @example
     * // Delete a few Vouchers
     * const { count } = await prisma.voucher.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VoucherDeleteManyArgs>(args?: SelectSubset<T, VoucherDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Vouchers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoucherUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Vouchers
     * const voucher = await prisma.voucher.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VoucherUpdateManyArgs>(args: SelectSubset<T, VoucherUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Voucher.
     * @param {VoucherUpsertArgs} args - Arguments to update or create a Voucher.
     * @example
     * // Update or create a Voucher
     * const voucher = await prisma.voucher.upsert({
     *   create: {
     *     // ... data to create a Voucher
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Voucher we want to update
     *   }
     * })
     */
    upsert<T extends VoucherUpsertArgs>(args: SelectSubset<T, VoucherUpsertArgs<ExtArgs>>): Prisma__VoucherClient<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Vouchers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoucherCountArgs} args - Arguments to filter Vouchers to count.
     * @example
     * // Count the number of Vouchers
     * const count = await prisma.voucher.count({
     *   where: {
     *     // ... the filter for the Vouchers we want to count
     *   }
     * })
    **/
    count<T extends VoucherCountArgs>(
      args?: Subset<T, VoucherCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VoucherCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Voucher.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoucherAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VoucherAggregateArgs>(args: Subset<T, VoucherAggregateArgs>): Prisma.PrismaPromise<GetVoucherAggregateType<T>>

    /**
     * Group by Voucher.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoucherGroupByArgs} args - Group by arguments.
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
      T extends VoucherGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VoucherGroupByArgs['orderBy'] }
        : { orderBy?: VoucherGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, VoucherGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVoucherGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Voucher model
   */
  readonly fields: VoucherFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Voucher.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VoucherClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    city<T extends CityDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CityDefaultArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    bilties<T extends Voucher$biltiesArgs<ExtArgs> = {}>(args?: Subset<T, Voucher$biltiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "findMany"> | Null>
    cashRecovery<T extends Voucher$cashRecoveryArgs<ExtArgs> = {}>(args?: Subset<T, Voucher$cashRecoveryArgs<ExtArgs>>): Prisma__CashRecoveryClient<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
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
   * Fields of the Voucher model
   */ 
  interface VoucherFieldRefs {
    readonly id: FieldRef<"Voucher", 'Int'>
    readonly voucherDate: FieldRef<"Voucher", 'DateTime'>
    readonly vehicleNumber: FieldRef<"Voucher", 'String'>
    readonly driverName: FieldRef<"Voucher", 'String'>
    readonly cityId: FieldRef<"Voucher", 'Int'>
    readonly status: FieldRef<"Voucher", 'String'>
    readonly isPaid: FieldRef<"Voucher", 'Boolean'>
    readonly totalRent: FieldRef<"Voucher", 'Int'>
    readonly totalLabor: FieldRef<"Voucher", 'Int'>
    readonly totalBiltyCharges: FieldRef<"Voucher", 'Int'>
    readonly totalTt: FieldRef<"Voucher", 'Int'>
    readonly totalAdvance: FieldRef<"Voucher", 'Int'>
    readonly totalCommission: FieldRef<"Voucher", 'Int'>
    readonly deliveryCharges: FieldRef<"Voucher", 'Int'>
    readonly laborTip: FieldRef<"Voucher", 'Int'>
    readonly vehicleRent: FieldRef<"Voucher", 'Int'>
    readonly grandTotal: FieldRef<"Voucher", 'Int'>
    readonly cancelReason: FieldRef<"Voucher", 'String'>
    readonly dayClosedAt: FieldRef<"Voucher", 'DateTime'>
    readonly createdAt: FieldRef<"Voucher", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Voucher findUnique
   */
  export type VoucherFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    /**
     * Filter, which Voucher to fetch.
     */
    where: VoucherWhereUniqueInput
  }

  /**
   * Voucher findUniqueOrThrow
   */
  export type VoucherFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    /**
     * Filter, which Voucher to fetch.
     */
    where: VoucherWhereUniqueInput
  }

  /**
   * Voucher findFirst
   */
  export type VoucherFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    /**
     * Filter, which Voucher to fetch.
     */
    where?: VoucherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vouchers to fetch.
     */
    orderBy?: VoucherOrderByWithRelationInput | VoucherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vouchers.
     */
    cursor?: VoucherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vouchers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vouchers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vouchers.
     */
    distinct?: VoucherScalarFieldEnum | VoucherScalarFieldEnum[]
  }

  /**
   * Voucher findFirstOrThrow
   */
  export type VoucherFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    /**
     * Filter, which Voucher to fetch.
     */
    where?: VoucherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vouchers to fetch.
     */
    orderBy?: VoucherOrderByWithRelationInput | VoucherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vouchers.
     */
    cursor?: VoucherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vouchers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vouchers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vouchers.
     */
    distinct?: VoucherScalarFieldEnum | VoucherScalarFieldEnum[]
  }

  /**
   * Voucher findMany
   */
  export type VoucherFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    /**
     * Filter, which Vouchers to fetch.
     */
    where?: VoucherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vouchers to fetch.
     */
    orderBy?: VoucherOrderByWithRelationInput | VoucherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Vouchers.
     */
    cursor?: VoucherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vouchers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vouchers.
     */
    skip?: number
    distinct?: VoucherScalarFieldEnum | VoucherScalarFieldEnum[]
  }

  /**
   * Voucher create
   */
  export type VoucherCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    /**
     * The data needed to create a Voucher.
     */
    data: XOR<VoucherCreateInput, VoucherUncheckedCreateInput>
  }

  /**
   * Voucher createMany
   */
  export type VoucherCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Vouchers.
     */
    data: VoucherCreateManyInput | VoucherCreateManyInput[]
  }

  /**
   * Voucher createManyAndReturn
   */
  export type VoucherCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Vouchers.
     */
    data: VoucherCreateManyInput | VoucherCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Voucher update
   */
  export type VoucherUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    /**
     * The data needed to update a Voucher.
     */
    data: XOR<VoucherUpdateInput, VoucherUncheckedUpdateInput>
    /**
     * Choose, which Voucher to update.
     */
    where: VoucherWhereUniqueInput
  }

  /**
   * Voucher updateMany
   */
  export type VoucherUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Vouchers.
     */
    data: XOR<VoucherUpdateManyMutationInput, VoucherUncheckedUpdateManyInput>
    /**
     * Filter which Vouchers to update
     */
    where?: VoucherWhereInput
  }

  /**
   * Voucher upsert
   */
  export type VoucherUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    /**
     * The filter to search for the Voucher to update in case it exists.
     */
    where: VoucherWhereUniqueInput
    /**
     * In case the Voucher found by the `where` argument doesn't exist, create a new Voucher with this data.
     */
    create: XOR<VoucherCreateInput, VoucherUncheckedCreateInput>
    /**
     * In case the Voucher was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VoucherUpdateInput, VoucherUncheckedUpdateInput>
  }

  /**
   * Voucher delete
   */
  export type VoucherDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    /**
     * Filter which Voucher to delete.
     */
    where: VoucherWhereUniqueInput
  }

  /**
   * Voucher deleteMany
   */
  export type VoucherDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vouchers to delete
     */
    where?: VoucherWhereInput
  }

  /**
   * Voucher.bilties
   */
  export type Voucher$biltiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    where?: BiltyWhereInput
    orderBy?: BiltyOrderByWithRelationInput | BiltyOrderByWithRelationInput[]
    cursor?: BiltyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BiltyScalarFieldEnum | BiltyScalarFieldEnum[]
  }

  /**
   * Voucher.cashRecovery
   */
  export type Voucher$cashRecoveryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
    where?: CashRecoveryWhereInput
  }

  /**
   * Voucher without action
   */
  export type VoucherDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
  }


  /**
   * Model Bilty
   */

  export type AggregateBilty = {
    _count: BiltyCountAggregateOutputType | null
    _avg: BiltyAvgAggregateOutputType | null
    _sum: BiltySumAggregateOutputType | null
    _min: BiltyMinAggregateOutputType | null
    _max: BiltyMaxAggregateOutputType | null
  }

  export type BiltyAvgAggregateOutputType = {
    id: number | null
    voucherId: number | null
    cityId: number | null
    partyId: number | null
    itemId: number | null
    quantity: number | null
    weightQty: number | null
    rent: number | null
    labor: number | null
    biltyCharges: number | null
    tt: number | null
    advance: number | null
    commission: number | null
  }

  export type BiltySumAggregateOutputType = {
    id: number | null
    voucherId: number | null
    cityId: number | null
    partyId: number | null
    itemId: number | null
    quantity: number | null
    weightQty: number | null
    rent: number | null
    labor: number | null
    biltyCharges: number | null
    tt: number | null
    advance: number | null
    commission: number | null
  }

  export type BiltyMinAggregateOutputType = {
    id: number | null
    biltyNumber: string | null
    biltyDate: Date | null
    voucherId: number | null
    cityId: number | null
    partyId: number | null
    itemId: number | null
    subCity: string | null
    senderName: string | null
    quantity: number | null
    weightQty: number | null
    rent: number | null
    labor: number | null
    biltyCharges: number | null
    tt: number | null
    advance: number | null
    commission: number | null
    isFree: boolean | null
    isPaid: boolean | null
    status: string | null
    cancelReason: string | null
    createdAt: Date | null
  }

  export type BiltyMaxAggregateOutputType = {
    id: number | null
    biltyNumber: string | null
    biltyDate: Date | null
    voucherId: number | null
    cityId: number | null
    partyId: number | null
    itemId: number | null
    subCity: string | null
    senderName: string | null
    quantity: number | null
    weightQty: number | null
    rent: number | null
    labor: number | null
    biltyCharges: number | null
    tt: number | null
    advance: number | null
    commission: number | null
    isFree: boolean | null
    isPaid: boolean | null
    status: string | null
    cancelReason: string | null
    createdAt: Date | null
  }

  export type BiltyCountAggregateOutputType = {
    id: number
    biltyNumber: number
    biltyDate: number
    voucherId: number
    cityId: number
    partyId: number
    itemId: number
    subCity: number
    senderName: number
    quantity: number
    weightQty: number
    rent: number
    labor: number
    biltyCharges: number
    tt: number
    advance: number
    commission: number
    isFree: number
    isPaid: number
    status: number
    cancelReason: number
    createdAt: number
    _all: number
  }


  export type BiltyAvgAggregateInputType = {
    id?: true
    voucherId?: true
    cityId?: true
    partyId?: true
    itemId?: true
    quantity?: true
    weightQty?: true
    rent?: true
    labor?: true
    biltyCharges?: true
    tt?: true
    advance?: true
    commission?: true
  }

  export type BiltySumAggregateInputType = {
    id?: true
    voucherId?: true
    cityId?: true
    partyId?: true
    itemId?: true
    quantity?: true
    weightQty?: true
    rent?: true
    labor?: true
    biltyCharges?: true
    tt?: true
    advance?: true
    commission?: true
  }

  export type BiltyMinAggregateInputType = {
    id?: true
    biltyNumber?: true
    biltyDate?: true
    voucherId?: true
    cityId?: true
    partyId?: true
    itemId?: true
    subCity?: true
    senderName?: true
    quantity?: true
    weightQty?: true
    rent?: true
    labor?: true
    biltyCharges?: true
    tt?: true
    advance?: true
    commission?: true
    isFree?: true
    isPaid?: true
    status?: true
    cancelReason?: true
    createdAt?: true
  }

  export type BiltyMaxAggregateInputType = {
    id?: true
    biltyNumber?: true
    biltyDate?: true
    voucherId?: true
    cityId?: true
    partyId?: true
    itemId?: true
    subCity?: true
    senderName?: true
    quantity?: true
    weightQty?: true
    rent?: true
    labor?: true
    biltyCharges?: true
    tt?: true
    advance?: true
    commission?: true
    isFree?: true
    isPaid?: true
    status?: true
    cancelReason?: true
    createdAt?: true
  }

  export type BiltyCountAggregateInputType = {
    id?: true
    biltyNumber?: true
    biltyDate?: true
    voucherId?: true
    cityId?: true
    partyId?: true
    itemId?: true
    subCity?: true
    senderName?: true
    quantity?: true
    weightQty?: true
    rent?: true
    labor?: true
    biltyCharges?: true
    tt?: true
    advance?: true
    commission?: true
    isFree?: true
    isPaid?: true
    status?: true
    cancelReason?: true
    createdAt?: true
    _all?: true
  }

  export type BiltyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bilty to aggregate.
     */
    where?: BiltyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bilties to fetch.
     */
    orderBy?: BiltyOrderByWithRelationInput | BiltyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BiltyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bilties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bilties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Bilties
    **/
    _count?: true | BiltyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BiltyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BiltySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BiltyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BiltyMaxAggregateInputType
  }

  export type GetBiltyAggregateType<T extends BiltyAggregateArgs> = {
        [P in keyof T & keyof AggregateBilty]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBilty[P]>
      : GetScalarType<T[P], AggregateBilty[P]>
  }




  export type BiltyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BiltyWhereInput
    orderBy?: BiltyOrderByWithAggregationInput | BiltyOrderByWithAggregationInput[]
    by: BiltyScalarFieldEnum[] | BiltyScalarFieldEnum
    having?: BiltyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BiltyCountAggregateInputType | true
    _avg?: BiltyAvgAggregateInputType
    _sum?: BiltySumAggregateInputType
    _min?: BiltyMinAggregateInputType
    _max?: BiltyMaxAggregateInputType
  }

  export type BiltyGroupByOutputType = {
    id: number
    biltyNumber: string
    biltyDate: Date
    voucherId: number | null
    cityId: number
    partyId: number
    itemId: number
    subCity: string | null
    senderName: string | null
    quantity: number
    weightQty: number
    rent: number
    labor: number
    biltyCharges: number
    tt: number
    advance: number
    commission: number
    isFree: boolean
    isPaid: boolean
    status: string
    cancelReason: string | null
    createdAt: Date
    _count: BiltyCountAggregateOutputType | null
    _avg: BiltyAvgAggregateOutputType | null
    _sum: BiltySumAggregateOutputType | null
    _min: BiltyMinAggregateOutputType | null
    _max: BiltyMaxAggregateOutputType | null
  }

  type GetBiltyGroupByPayload<T extends BiltyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BiltyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BiltyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BiltyGroupByOutputType[P]>
            : GetScalarType<T[P], BiltyGroupByOutputType[P]>
        }
      >
    >


  export type BiltySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    biltyNumber?: boolean
    biltyDate?: boolean
    voucherId?: boolean
    cityId?: boolean
    partyId?: boolean
    itemId?: boolean
    subCity?: boolean
    senderName?: boolean
    quantity?: boolean
    weightQty?: boolean
    rent?: boolean
    labor?: boolean
    biltyCharges?: boolean
    tt?: boolean
    advance?: boolean
    commission?: boolean
    isFree?: boolean
    isPaid?: boolean
    status?: boolean
    cancelReason?: boolean
    createdAt?: boolean
    voucher?: boolean | Bilty$voucherArgs<ExtArgs>
    city?: boolean | CityDefaultArgs<ExtArgs>
    party?: boolean | PartyDefaultArgs<ExtArgs>
    item?: boolean | ItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bilty"]>

  export type BiltySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    biltyNumber?: boolean
    biltyDate?: boolean
    voucherId?: boolean
    cityId?: boolean
    partyId?: boolean
    itemId?: boolean
    subCity?: boolean
    senderName?: boolean
    quantity?: boolean
    weightQty?: boolean
    rent?: boolean
    labor?: boolean
    biltyCharges?: boolean
    tt?: boolean
    advance?: boolean
    commission?: boolean
    isFree?: boolean
    isPaid?: boolean
    status?: boolean
    cancelReason?: boolean
    createdAt?: boolean
    voucher?: boolean | Bilty$voucherArgs<ExtArgs>
    city?: boolean | CityDefaultArgs<ExtArgs>
    party?: boolean | PartyDefaultArgs<ExtArgs>
    item?: boolean | ItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bilty"]>

  export type BiltySelectScalar = {
    id?: boolean
    biltyNumber?: boolean
    biltyDate?: boolean
    voucherId?: boolean
    cityId?: boolean
    partyId?: boolean
    itemId?: boolean
    subCity?: boolean
    senderName?: boolean
    quantity?: boolean
    weightQty?: boolean
    rent?: boolean
    labor?: boolean
    biltyCharges?: boolean
    tt?: boolean
    advance?: boolean
    commission?: boolean
    isFree?: boolean
    isPaid?: boolean
    status?: boolean
    cancelReason?: boolean
    createdAt?: boolean
  }

  export type BiltyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    voucher?: boolean | Bilty$voucherArgs<ExtArgs>
    city?: boolean | CityDefaultArgs<ExtArgs>
    party?: boolean | PartyDefaultArgs<ExtArgs>
    item?: boolean | ItemDefaultArgs<ExtArgs>
  }
  export type BiltyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    voucher?: boolean | Bilty$voucherArgs<ExtArgs>
    city?: boolean | CityDefaultArgs<ExtArgs>
    party?: boolean | PartyDefaultArgs<ExtArgs>
    item?: boolean | ItemDefaultArgs<ExtArgs>
  }

  export type $BiltyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Bilty"
    objects: {
      voucher: Prisma.$VoucherPayload<ExtArgs> | null
      city: Prisma.$CityPayload<ExtArgs>
      party: Prisma.$PartyPayload<ExtArgs>
      item: Prisma.$ItemPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      biltyNumber: string
      biltyDate: Date
      voucherId: number | null
      cityId: number
      partyId: number
      itemId: number
      subCity: string | null
      senderName: string | null
      quantity: number
      weightQty: number
      rent: number
      labor: number
      biltyCharges: number
      tt: number
      advance: number
      commission: number
      isFree: boolean
      isPaid: boolean
      status: string
      cancelReason: string | null
      createdAt: Date
    }, ExtArgs["result"]["bilty"]>
    composites: {}
  }

  type BiltyGetPayload<S extends boolean | null | undefined | BiltyDefaultArgs> = $Result.GetResult<Prisma.$BiltyPayload, S>

  type BiltyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<BiltyFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: BiltyCountAggregateInputType | true
    }

  export interface BiltyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Bilty'], meta: { name: 'Bilty' } }
    /**
     * Find zero or one Bilty that matches the filter.
     * @param {BiltyFindUniqueArgs} args - Arguments to find a Bilty
     * @example
     * // Get one Bilty
     * const bilty = await prisma.bilty.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BiltyFindUniqueArgs>(args: SelectSubset<T, BiltyFindUniqueArgs<ExtArgs>>): Prisma__BiltyClient<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Bilty that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {BiltyFindUniqueOrThrowArgs} args - Arguments to find a Bilty
     * @example
     * // Get one Bilty
     * const bilty = await prisma.bilty.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BiltyFindUniqueOrThrowArgs>(args: SelectSubset<T, BiltyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BiltyClient<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Bilty that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BiltyFindFirstArgs} args - Arguments to find a Bilty
     * @example
     * // Get one Bilty
     * const bilty = await prisma.bilty.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BiltyFindFirstArgs>(args?: SelectSubset<T, BiltyFindFirstArgs<ExtArgs>>): Prisma__BiltyClient<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Bilty that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BiltyFindFirstOrThrowArgs} args - Arguments to find a Bilty
     * @example
     * // Get one Bilty
     * const bilty = await prisma.bilty.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BiltyFindFirstOrThrowArgs>(args?: SelectSubset<T, BiltyFindFirstOrThrowArgs<ExtArgs>>): Prisma__BiltyClient<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Bilties that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BiltyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Bilties
     * const bilties = await prisma.bilty.findMany()
     * 
     * // Get first 10 Bilties
     * const bilties = await prisma.bilty.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const biltyWithIdOnly = await prisma.bilty.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BiltyFindManyArgs>(args?: SelectSubset<T, BiltyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Bilty.
     * @param {BiltyCreateArgs} args - Arguments to create a Bilty.
     * @example
     * // Create one Bilty
     * const Bilty = await prisma.bilty.create({
     *   data: {
     *     // ... data to create a Bilty
     *   }
     * })
     * 
     */
    create<T extends BiltyCreateArgs>(args: SelectSubset<T, BiltyCreateArgs<ExtArgs>>): Prisma__BiltyClient<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Bilties.
     * @param {BiltyCreateManyArgs} args - Arguments to create many Bilties.
     * @example
     * // Create many Bilties
     * const bilty = await prisma.bilty.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BiltyCreateManyArgs>(args?: SelectSubset<T, BiltyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Bilties and returns the data saved in the database.
     * @param {BiltyCreateManyAndReturnArgs} args - Arguments to create many Bilties.
     * @example
     * // Create many Bilties
     * const bilty = await prisma.bilty.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Bilties and only return the `id`
     * const biltyWithIdOnly = await prisma.bilty.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BiltyCreateManyAndReturnArgs>(args?: SelectSubset<T, BiltyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Bilty.
     * @param {BiltyDeleteArgs} args - Arguments to delete one Bilty.
     * @example
     * // Delete one Bilty
     * const Bilty = await prisma.bilty.delete({
     *   where: {
     *     // ... filter to delete one Bilty
     *   }
     * })
     * 
     */
    delete<T extends BiltyDeleteArgs>(args: SelectSubset<T, BiltyDeleteArgs<ExtArgs>>): Prisma__BiltyClient<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Bilty.
     * @param {BiltyUpdateArgs} args - Arguments to update one Bilty.
     * @example
     * // Update one Bilty
     * const bilty = await prisma.bilty.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BiltyUpdateArgs>(args: SelectSubset<T, BiltyUpdateArgs<ExtArgs>>): Prisma__BiltyClient<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Bilties.
     * @param {BiltyDeleteManyArgs} args - Arguments to filter Bilties to delete.
     * @example
     * // Delete a few Bilties
     * const { count } = await prisma.bilty.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BiltyDeleteManyArgs>(args?: SelectSubset<T, BiltyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Bilties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BiltyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Bilties
     * const bilty = await prisma.bilty.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BiltyUpdateManyArgs>(args: SelectSubset<T, BiltyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Bilty.
     * @param {BiltyUpsertArgs} args - Arguments to update or create a Bilty.
     * @example
     * // Update or create a Bilty
     * const bilty = await prisma.bilty.upsert({
     *   create: {
     *     // ... data to create a Bilty
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Bilty we want to update
     *   }
     * })
     */
    upsert<T extends BiltyUpsertArgs>(args: SelectSubset<T, BiltyUpsertArgs<ExtArgs>>): Prisma__BiltyClient<$Result.GetResult<Prisma.$BiltyPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Bilties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BiltyCountArgs} args - Arguments to filter Bilties to count.
     * @example
     * // Count the number of Bilties
     * const count = await prisma.bilty.count({
     *   where: {
     *     // ... the filter for the Bilties we want to count
     *   }
     * })
    **/
    count<T extends BiltyCountArgs>(
      args?: Subset<T, BiltyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BiltyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Bilty.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BiltyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BiltyAggregateArgs>(args: Subset<T, BiltyAggregateArgs>): Prisma.PrismaPromise<GetBiltyAggregateType<T>>

    /**
     * Group by Bilty.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BiltyGroupByArgs} args - Group by arguments.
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
      T extends BiltyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BiltyGroupByArgs['orderBy'] }
        : { orderBy?: BiltyGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BiltyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBiltyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Bilty model
   */
  readonly fields: BiltyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Bilty.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BiltyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    voucher<T extends Bilty$voucherArgs<ExtArgs> = {}>(args?: Subset<T, Bilty$voucherArgs<ExtArgs>>): Prisma__VoucherClient<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    city<T extends CityDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CityDefaultArgs<ExtArgs>>): Prisma__CityClient<$Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    party<T extends PartyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PartyDefaultArgs<ExtArgs>>): Prisma__PartyClient<$Result.GetResult<Prisma.$PartyPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    item<T extends ItemDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ItemDefaultArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the Bilty model
   */ 
  interface BiltyFieldRefs {
    readonly id: FieldRef<"Bilty", 'Int'>
    readonly biltyNumber: FieldRef<"Bilty", 'String'>
    readonly biltyDate: FieldRef<"Bilty", 'DateTime'>
    readonly voucherId: FieldRef<"Bilty", 'Int'>
    readonly cityId: FieldRef<"Bilty", 'Int'>
    readonly partyId: FieldRef<"Bilty", 'Int'>
    readonly itemId: FieldRef<"Bilty", 'Int'>
    readonly subCity: FieldRef<"Bilty", 'String'>
    readonly senderName: FieldRef<"Bilty", 'String'>
    readonly quantity: FieldRef<"Bilty", 'Int'>
    readonly weightQty: FieldRef<"Bilty", 'Int'>
    readonly rent: FieldRef<"Bilty", 'Int'>
    readonly labor: FieldRef<"Bilty", 'Int'>
    readonly biltyCharges: FieldRef<"Bilty", 'Int'>
    readonly tt: FieldRef<"Bilty", 'Int'>
    readonly advance: FieldRef<"Bilty", 'Int'>
    readonly commission: FieldRef<"Bilty", 'Int'>
    readonly isFree: FieldRef<"Bilty", 'Boolean'>
    readonly isPaid: FieldRef<"Bilty", 'Boolean'>
    readonly status: FieldRef<"Bilty", 'String'>
    readonly cancelReason: FieldRef<"Bilty", 'String'>
    readonly createdAt: FieldRef<"Bilty", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Bilty findUnique
   */
  export type BiltyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    /**
     * Filter, which Bilty to fetch.
     */
    where: BiltyWhereUniqueInput
  }

  /**
   * Bilty findUniqueOrThrow
   */
  export type BiltyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    /**
     * Filter, which Bilty to fetch.
     */
    where: BiltyWhereUniqueInput
  }

  /**
   * Bilty findFirst
   */
  export type BiltyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    /**
     * Filter, which Bilty to fetch.
     */
    where?: BiltyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bilties to fetch.
     */
    orderBy?: BiltyOrderByWithRelationInput | BiltyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Bilties.
     */
    cursor?: BiltyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bilties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bilties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Bilties.
     */
    distinct?: BiltyScalarFieldEnum | BiltyScalarFieldEnum[]
  }

  /**
   * Bilty findFirstOrThrow
   */
  export type BiltyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    /**
     * Filter, which Bilty to fetch.
     */
    where?: BiltyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bilties to fetch.
     */
    orderBy?: BiltyOrderByWithRelationInput | BiltyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Bilties.
     */
    cursor?: BiltyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bilties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bilties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Bilties.
     */
    distinct?: BiltyScalarFieldEnum | BiltyScalarFieldEnum[]
  }

  /**
   * Bilty findMany
   */
  export type BiltyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    /**
     * Filter, which Bilties to fetch.
     */
    where?: BiltyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bilties to fetch.
     */
    orderBy?: BiltyOrderByWithRelationInput | BiltyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Bilties.
     */
    cursor?: BiltyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bilties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bilties.
     */
    skip?: number
    distinct?: BiltyScalarFieldEnum | BiltyScalarFieldEnum[]
  }

  /**
   * Bilty create
   */
  export type BiltyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    /**
     * The data needed to create a Bilty.
     */
    data: XOR<BiltyCreateInput, BiltyUncheckedCreateInput>
  }

  /**
   * Bilty createMany
   */
  export type BiltyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Bilties.
     */
    data: BiltyCreateManyInput | BiltyCreateManyInput[]
  }

  /**
   * Bilty createManyAndReturn
   */
  export type BiltyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Bilties.
     */
    data: BiltyCreateManyInput | BiltyCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Bilty update
   */
  export type BiltyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    /**
     * The data needed to update a Bilty.
     */
    data: XOR<BiltyUpdateInput, BiltyUncheckedUpdateInput>
    /**
     * Choose, which Bilty to update.
     */
    where: BiltyWhereUniqueInput
  }

  /**
   * Bilty updateMany
   */
  export type BiltyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Bilties.
     */
    data: XOR<BiltyUpdateManyMutationInput, BiltyUncheckedUpdateManyInput>
    /**
     * Filter which Bilties to update
     */
    where?: BiltyWhereInput
  }

  /**
   * Bilty upsert
   */
  export type BiltyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    /**
     * The filter to search for the Bilty to update in case it exists.
     */
    where: BiltyWhereUniqueInput
    /**
     * In case the Bilty found by the `where` argument doesn't exist, create a new Bilty with this data.
     */
    create: XOR<BiltyCreateInput, BiltyUncheckedCreateInput>
    /**
     * In case the Bilty was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BiltyUpdateInput, BiltyUncheckedUpdateInput>
  }

  /**
   * Bilty delete
   */
  export type BiltyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
    /**
     * Filter which Bilty to delete.
     */
    where: BiltyWhereUniqueInput
  }

  /**
   * Bilty deleteMany
   */
  export type BiltyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bilties to delete
     */
    where?: BiltyWhereInput
  }

  /**
   * Bilty.voucher
   */
  export type Bilty$voucherArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Voucher
     */
    select?: VoucherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoucherInclude<ExtArgs> | null
    where?: VoucherWhereInput
  }

  /**
   * Bilty without action
   */
  export type BiltyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bilty
     */
    select?: BiltySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BiltyInclude<ExtArgs> | null
  }


  /**
   * Model CashRecovery
   */

  export type AggregateCashRecovery = {
    _count: CashRecoveryCountAggregateOutputType | null
    _avg: CashRecoveryAvgAggregateOutputType | null
    _sum: CashRecoverySumAggregateOutputType | null
    _min: CashRecoveryMinAggregateOutputType | null
    _max: CashRecoveryMaxAggregateOutputType | null
  }

  export type CashRecoveryAvgAggregateOutputType = {
    id: number | null
    voucherId: number | null
    expectedAmount: number | null
    receivedAmount: number | null
    remaining: number | null
  }

  export type CashRecoverySumAggregateOutputType = {
    id: number | null
    voucherId: number | null
    expectedAmount: number | null
    receivedAmount: number | null
    remaining: number | null
  }

  export type CashRecoveryMinAggregateOutputType = {
    id: number | null
    voucherId: number | null
    expectedAmount: number | null
    receivedAmount: number | null
    remaining: number | null
    status: string | null
    updatedAt: Date | null
  }

  export type CashRecoveryMaxAggregateOutputType = {
    id: number | null
    voucherId: number | null
    expectedAmount: number | null
    receivedAmount: number | null
    remaining: number | null
    status: string | null
    updatedAt: Date | null
  }

  export type CashRecoveryCountAggregateOutputType = {
    id: number
    voucherId: number
    expectedAmount: number
    receivedAmount: number
    remaining: number
    status: number
    updatedAt: number
    _all: number
  }


  export type CashRecoveryAvgAggregateInputType = {
    id?: true
    voucherId?: true
    expectedAmount?: true
    receivedAmount?: true
    remaining?: true
  }

  export type CashRecoverySumAggregateInputType = {
    id?: true
    voucherId?: true
    expectedAmount?: true
    receivedAmount?: true
    remaining?: true
  }

  export type CashRecoveryMinAggregateInputType = {
    id?: true
    voucherId?: true
    expectedAmount?: true
    receivedAmount?: true
    remaining?: true
    status?: true
    updatedAt?: true
  }

  export type CashRecoveryMaxAggregateInputType = {
    id?: true
    voucherId?: true
    expectedAmount?: true
    receivedAmount?: true
    remaining?: true
    status?: true
    updatedAt?: true
  }

  export type CashRecoveryCountAggregateInputType = {
    id?: true
    voucherId?: true
    expectedAmount?: true
    receivedAmount?: true
    remaining?: true
    status?: true
    updatedAt?: true
    _all?: true
  }

  export type CashRecoveryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CashRecovery to aggregate.
     */
    where?: CashRecoveryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashRecoveries to fetch.
     */
    orderBy?: CashRecoveryOrderByWithRelationInput | CashRecoveryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CashRecoveryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashRecoveries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashRecoveries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CashRecoveries
    **/
    _count?: true | CashRecoveryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CashRecoveryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CashRecoverySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CashRecoveryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CashRecoveryMaxAggregateInputType
  }

  export type GetCashRecoveryAggregateType<T extends CashRecoveryAggregateArgs> = {
        [P in keyof T & keyof AggregateCashRecovery]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCashRecovery[P]>
      : GetScalarType<T[P], AggregateCashRecovery[P]>
  }




  export type CashRecoveryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashRecoveryWhereInput
    orderBy?: CashRecoveryOrderByWithAggregationInput | CashRecoveryOrderByWithAggregationInput[]
    by: CashRecoveryScalarFieldEnum[] | CashRecoveryScalarFieldEnum
    having?: CashRecoveryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CashRecoveryCountAggregateInputType | true
    _avg?: CashRecoveryAvgAggregateInputType
    _sum?: CashRecoverySumAggregateInputType
    _min?: CashRecoveryMinAggregateInputType
    _max?: CashRecoveryMaxAggregateInputType
  }

  export type CashRecoveryGroupByOutputType = {
    id: number
    voucherId: number
    expectedAmount: number
    receivedAmount: number
    remaining: number
    status: string
    updatedAt: Date
    _count: CashRecoveryCountAggregateOutputType | null
    _avg: CashRecoveryAvgAggregateOutputType | null
    _sum: CashRecoverySumAggregateOutputType | null
    _min: CashRecoveryMinAggregateOutputType | null
    _max: CashRecoveryMaxAggregateOutputType | null
  }

  type GetCashRecoveryGroupByPayload<T extends CashRecoveryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CashRecoveryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CashRecoveryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CashRecoveryGroupByOutputType[P]>
            : GetScalarType<T[P], CashRecoveryGroupByOutputType[P]>
        }
      >
    >


  export type CashRecoverySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    voucherId?: boolean
    expectedAmount?: boolean
    receivedAmount?: boolean
    remaining?: boolean
    status?: boolean
    updatedAt?: boolean
    voucher?: boolean | VoucherDefaultArgs<ExtArgs>
    payments?: boolean | CashRecovery$paymentsArgs<ExtArgs>
    _count?: boolean | CashRecoveryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashRecovery"]>

  export type CashRecoverySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    voucherId?: boolean
    expectedAmount?: boolean
    receivedAmount?: boolean
    remaining?: boolean
    status?: boolean
    updatedAt?: boolean
    voucher?: boolean | VoucherDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashRecovery"]>

  export type CashRecoverySelectScalar = {
    id?: boolean
    voucherId?: boolean
    expectedAmount?: boolean
    receivedAmount?: boolean
    remaining?: boolean
    status?: boolean
    updatedAt?: boolean
  }

  export type CashRecoveryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    voucher?: boolean | VoucherDefaultArgs<ExtArgs>
    payments?: boolean | CashRecovery$paymentsArgs<ExtArgs>
    _count?: boolean | CashRecoveryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CashRecoveryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    voucher?: boolean | VoucherDefaultArgs<ExtArgs>
  }

  export type $CashRecoveryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CashRecovery"
    objects: {
      voucher: Prisma.$VoucherPayload<ExtArgs>
      payments: Prisma.$CashPaymentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      voucherId: number
      expectedAmount: number
      receivedAmount: number
      remaining: number
      status: string
      updatedAt: Date
    }, ExtArgs["result"]["cashRecovery"]>
    composites: {}
  }

  type CashRecoveryGetPayload<S extends boolean | null | undefined | CashRecoveryDefaultArgs> = $Result.GetResult<Prisma.$CashRecoveryPayload, S>

  type CashRecoveryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CashRecoveryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CashRecoveryCountAggregateInputType | true
    }

  export interface CashRecoveryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CashRecovery'], meta: { name: 'CashRecovery' } }
    /**
     * Find zero or one CashRecovery that matches the filter.
     * @param {CashRecoveryFindUniqueArgs} args - Arguments to find a CashRecovery
     * @example
     * // Get one CashRecovery
     * const cashRecovery = await prisma.cashRecovery.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CashRecoveryFindUniqueArgs>(args: SelectSubset<T, CashRecoveryFindUniqueArgs<ExtArgs>>): Prisma__CashRecoveryClient<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CashRecovery that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CashRecoveryFindUniqueOrThrowArgs} args - Arguments to find a CashRecovery
     * @example
     * // Get one CashRecovery
     * const cashRecovery = await prisma.cashRecovery.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CashRecoveryFindUniqueOrThrowArgs>(args: SelectSubset<T, CashRecoveryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CashRecoveryClient<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CashRecovery that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRecoveryFindFirstArgs} args - Arguments to find a CashRecovery
     * @example
     * // Get one CashRecovery
     * const cashRecovery = await prisma.cashRecovery.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CashRecoveryFindFirstArgs>(args?: SelectSubset<T, CashRecoveryFindFirstArgs<ExtArgs>>): Prisma__CashRecoveryClient<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CashRecovery that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRecoveryFindFirstOrThrowArgs} args - Arguments to find a CashRecovery
     * @example
     * // Get one CashRecovery
     * const cashRecovery = await prisma.cashRecovery.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CashRecoveryFindFirstOrThrowArgs>(args?: SelectSubset<T, CashRecoveryFindFirstOrThrowArgs<ExtArgs>>): Prisma__CashRecoveryClient<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CashRecoveries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRecoveryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CashRecoveries
     * const cashRecoveries = await prisma.cashRecovery.findMany()
     * 
     * // Get first 10 CashRecoveries
     * const cashRecoveries = await prisma.cashRecovery.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cashRecoveryWithIdOnly = await prisma.cashRecovery.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CashRecoveryFindManyArgs>(args?: SelectSubset<T, CashRecoveryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CashRecovery.
     * @param {CashRecoveryCreateArgs} args - Arguments to create a CashRecovery.
     * @example
     * // Create one CashRecovery
     * const CashRecovery = await prisma.cashRecovery.create({
     *   data: {
     *     // ... data to create a CashRecovery
     *   }
     * })
     * 
     */
    create<T extends CashRecoveryCreateArgs>(args: SelectSubset<T, CashRecoveryCreateArgs<ExtArgs>>): Prisma__CashRecoveryClient<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CashRecoveries.
     * @param {CashRecoveryCreateManyArgs} args - Arguments to create many CashRecoveries.
     * @example
     * // Create many CashRecoveries
     * const cashRecovery = await prisma.cashRecovery.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CashRecoveryCreateManyArgs>(args?: SelectSubset<T, CashRecoveryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CashRecoveries and returns the data saved in the database.
     * @param {CashRecoveryCreateManyAndReturnArgs} args - Arguments to create many CashRecoveries.
     * @example
     * // Create many CashRecoveries
     * const cashRecovery = await prisma.cashRecovery.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CashRecoveries and only return the `id`
     * const cashRecoveryWithIdOnly = await prisma.cashRecovery.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CashRecoveryCreateManyAndReturnArgs>(args?: SelectSubset<T, CashRecoveryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CashRecovery.
     * @param {CashRecoveryDeleteArgs} args - Arguments to delete one CashRecovery.
     * @example
     * // Delete one CashRecovery
     * const CashRecovery = await prisma.cashRecovery.delete({
     *   where: {
     *     // ... filter to delete one CashRecovery
     *   }
     * })
     * 
     */
    delete<T extends CashRecoveryDeleteArgs>(args: SelectSubset<T, CashRecoveryDeleteArgs<ExtArgs>>): Prisma__CashRecoveryClient<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CashRecovery.
     * @param {CashRecoveryUpdateArgs} args - Arguments to update one CashRecovery.
     * @example
     * // Update one CashRecovery
     * const cashRecovery = await prisma.cashRecovery.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CashRecoveryUpdateArgs>(args: SelectSubset<T, CashRecoveryUpdateArgs<ExtArgs>>): Prisma__CashRecoveryClient<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CashRecoveries.
     * @param {CashRecoveryDeleteManyArgs} args - Arguments to filter CashRecoveries to delete.
     * @example
     * // Delete a few CashRecoveries
     * const { count } = await prisma.cashRecovery.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CashRecoveryDeleteManyArgs>(args?: SelectSubset<T, CashRecoveryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CashRecoveries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRecoveryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CashRecoveries
     * const cashRecovery = await prisma.cashRecovery.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CashRecoveryUpdateManyArgs>(args: SelectSubset<T, CashRecoveryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CashRecovery.
     * @param {CashRecoveryUpsertArgs} args - Arguments to update or create a CashRecovery.
     * @example
     * // Update or create a CashRecovery
     * const cashRecovery = await prisma.cashRecovery.upsert({
     *   create: {
     *     // ... data to create a CashRecovery
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CashRecovery we want to update
     *   }
     * })
     */
    upsert<T extends CashRecoveryUpsertArgs>(args: SelectSubset<T, CashRecoveryUpsertArgs<ExtArgs>>): Prisma__CashRecoveryClient<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CashRecoveries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRecoveryCountArgs} args - Arguments to filter CashRecoveries to count.
     * @example
     * // Count the number of CashRecoveries
     * const count = await prisma.cashRecovery.count({
     *   where: {
     *     // ... the filter for the CashRecoveries we want to count
     *   }
     * })
    **/
    count<T extends CashRecoveryCountArgs>(
      args?: Subset<T, CashRecoveryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CashRecoveryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CashRecovery.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRecoveryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CashRecoveryAggregateArgs>(args: Subset<T, CashRecoveryAggregateArgs>): Prisma.PrismaPromise<GetCashRecoveryAggregateType<T>>

    /**
     * Group by CashRecovery.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRecoveryGroupByArgs} args - Group by arguments.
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
      T extends CashRecoveryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CashRecoveryGroupByArgs['orderBy'] }
        : { orderBy?: CashRecoveryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CashRecoveryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCashRecoveryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CashRecovery model
   */
  readonly fields: CashRecoveryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CashRecovery.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CashRecoveryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    voucher<T extends VoucherDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VoucherDefaultArgs<ExtArgs>>): Prisma__VoucherClient<$Result.GetResult<Prisma.$VoucherPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    payments<T extends CashRecovery$paymentsArgs<ExtArgs> = {}>(args?: Subset<T, CashRecovery$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the CashRecovery model
   */ 
  interface CashRecoveryFieldRefs {
    readonly id: FieldRef<"CashRecovery", 'Int'>
    readonly voucherId: FieldRef<"CashRecovery", 'Int'>
    readonly expectedAmount: FieldRef<"CashRecovery", 'Int'>
    readonly receivedAmount: FieldRef<"CashRecovery", 'Int'>
    readonly remaining: FieldRef<"CashRecovery", 'Int'>
    readonly status: FieldRef<"CashRecovery", 'String'>
    readonly updatedAt: FieldRef<"CashRecovery", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CashRecovery findUnique
   */
  export type CashRecoveryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
    /**
     * Filter, which CashRecovery to fetch.
     */
    where: CashRecoveryWhereUniqueInput
  }

  /**
   * CashRecovery findUniqueOrThrow
   */
  export type CashRecoveryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
    /**
     * Filter, which CashRecovery to fetch.
     */
    where: CashRecoveryWhereUniqueInput
  }

  /**
   * CashRecovery findFirst
   */
  export type CashRecoveryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
    /**
     * Filter, which CashRecovery to fetch.
     */
    where?: CashRecoveryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashRecoveries to fetch.
     */
    orderBy?: CashRecoveryOrderByWithRelationInput | CashRecoveryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CashRecoveries.
     */
    cursor?: CashRecoveryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashRecoveries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashRecoveries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashRecoveries.
     */
    distinct?: CashRecoveryScalarFieldEnum | CashRecoveryScalarFieldEnum[]
  }

  /**
   * CashRecovery findFirstOrThrow
   */
  export type CashRecoveryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
    /**
     * Filter, which CashRecovery to fetch.
     */
    where?: CashRecoveryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashRecoveries to fetch.
     */
    orderBy?: CashRecoveryOrderByWithRelationInput | CashRecoveryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CashRecoveries.
     */
    cursor?: CashRecoveryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashRecoveries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashRecoveries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashRecoveries.
     */
    distinct?: CashRecoveryScalarFieldEnum | CashRecoveryScalarFieldEnum[]
  }

  /**
   * CashRecovery findMany
   */
  export type CashRecoveryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
    /**
     * Filter, which CashRecoveries to fetch.
     */
    where?: CashRecoveryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashRecoveries to fetch.
     */
    orderBy?: CashRecoveryOrderByWithRelationInput | CashRecoveryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CashRecoveries.
     */
    cursor?: CashRecoveryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashRecoveries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashRecoveries.
     */
    skip?: number
    distinct?: CashRecoveryScalarFieldEnum | CashRecoveryScalarFieldEnum[]
  }

  /**
   * CashRecovery create
   */
  export type CashRecoveryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
    /**
     * The data needed to create a CashRecovery.
     */
    data: XOR<CashRecoveryCreateInput, CashRecoveryUncheckedCreateInput>
  }

  /**
   * CashRecovery createMany
   */
  export type CashRecoveryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CashRecoveries.
     */
    data: CashRecoveryCreateManyInput | CashRecoveryCreateManyInput[]
  }

  /**
   * CashRecovery createManyAndReturn
   */
  export type CashRecoveryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CashRecoveries.
     */
    data: CashRecoveryCreateManyInput | CashRecoveryCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CashRecovery update
   */
  export type CashRecoveryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
    /**
     * The data needed to update a CashRecovery.
     */
    data: XOR<CashRecoveryUpdateInput, CashRecoveryUncheckedUpdateInput>
    /**
     * Choose, which CashRecovery to update.
     */
    where: CashRecoveryWhereUniqueInput
  }

  /**
   * CashRecovery updateMany
   */
  export type CashRecoveryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CashRecoveries.
     */
    data: XOR<CashRecoveryUpdateManyMutationInput, CashRecoveryUncheckedUpdateManyInput>
    /**
     * Filter which CashRecoveries to update
     */
    where?: CashRecoveryWhereInput
  }

  /**
   * CashRecovery upsert
   */
  export type CashRecoveryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
    /**
     * The filter to search for the CashRecovery to update in case it exists.
     */
    where: CashRecoveryWhereUniqueInput
    /**
     * In case the CashRecovery found by the `where` argument doesn't exist, create a new CashRecovery with this data.
     */
    create: XOR<CashRecoveryCreateInput, CashRecoveryUncheckedCreateInput>
    /**
     * In case the CashRecovery was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CashRecoveryUpdateInput, CashRecoveryUncheckedUpdateInput>
  }

  /**
   * CashRecovery delete
   */
  export type CashRecoveryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
    /**
     * Filter which CashRecovery to delete.
     */
    where: CashRecoveryWhereUniqueInput
  }

  /**
   * CashRecovery deleteMany
   */
  export type CashRecoveryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CashRecoveries to delete
     */
    where?: CashRecoveryWhereInput
  }

  /**
   * CashRecovery.payments
   */
  export type CashRecovery$paymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
    where?: CashPaymentWhereInput
    orderBy?: CashPaymentOrderByWithRelationInput | CashPaymentOrderByWithRelationInput[]
    cursor?: CashPaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CashPaymentScalarFieldEnum | CashPaymentScalarFieldEnum[]
  }

  /**
   * CashRecovery without action
   */
  export type CashRecoveryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRecovery
     */
    select?: CashRecoverySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRecoveryInclude<ExtArgs> | null
  }


  /**
   * Model CashPayment
   */

  export type AggregateCashPayment = {
    _count: CashPaymentCountAggregateOutputType | null
    _avg: CashPaymentAvgAggregateOutputType | null
    _sum: CashPaymentSumAggregateOutputType | null
    _min: CashPaymentMinAggregateOutputType | null
    _max: CashPaymentMaxAggregateOutputType | null
  }

  export type CashPaymentAvgAggregateOutputType = {
    id: number | null
    recoveryId: number | null
    amount: number | null
  }

  export type CashPaymentSumAggregateOutputType = {
    id: number | null
    recoveryId: number | null
    amount: number | null
  }

  export type CashPaymentMinAggregateOutputType = {
    id: number | null
    recoveryId: number | null
    amount: number | null
    paymentDate: Date | null
    paymentMethod: string | null
    remarks: string | null
  }

  export type CashPaymentMaxAggregateOutputType = {
    id: number | null
    recoveryId: number | null
    amount: number | null
    paymentDate: Date | null
    paymentMethod: string | null
    remarks: string | null
  }

  export type CashPaymentCountAggregateOutputType = {
    id: number
    recoveryId: number
    amount: number
    paymentDate: number
    paymentMethod: number
    remarks: number
    _all: number
  }


  export type CashPaymentAvgAggregateInputType = {
    id?: true
    recoveryId?: true
    amount?: true
  }

  export type CashPaymentSumAggregateInputType = {
    id?: true
    recoveryId?: true
    amount?: true
  }

  export type CashPaymentMinAggregateInputType = {
    id?: true
    recoveryId?: true
    amount?: true
    paymentDate?: true
    paymentMethod?: true
    remarks?: true
  }

  export type CashPaymentMaxAggregateInputType = {
    id?: true
    recoveryId?: true
    amount?: true
    paymentDate?: true
    paymentMethod?: true
    remarks?: true
  }

  export type CashPaymentCountAggregateInputType = {
    id?: true
    recoveryId?: true
    amount?: true
    paymentDate?: true
    paymentMethod?: true
    remarks?: true
    _all?: true
  }

  export type CashPaymentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CashPayment to aggregate.
     */
    where?: CashPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashPayments to fetch.
     */
    orderBy?: CashPaymentOrderByWithRelationInput | CashPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CashPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CashPayments
    **/
    _count?: true | CashPaymentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CashPaymentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CashPaymentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CashPaymentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CashPaymentMaxAggregateInputType
  }

  export type GetCashPaymentAggregateType<T extends CashPaymentAggregateArgs> = {
        [P in keyof T & keyof AggregateCashPayment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCashPayment[P]>
      : GetScalarType<T[P], AggregateCashPayment[P]>
  }




  export type CashPaymentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashPaymentWhereInput
    orderBy?: CashPaymentOrderByWithAggregationInput | CashPaymentOrderByWithAggregationInput[]
    by: CashPaymentScalarFieldEnum[] | CashPaymentScalarFieldEnum
    having?: CashPaymentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CashPaymentCountAggregateInputType | true
    _avg?: CashPaymentAvgAggregateInputType
    _sum?: CashPaymentSumAggregateInputType
    _min?: CashPaymentMinAggregateInputType
    _max?: CashPaymentMaxAggregateInputType
  }

  export type CashPaymentGroupByOutputType = {
    id: number
    recoveryId: number
    amount: number
    paymentDate: Date
    paymentMethod: string | null
    remarks: string | null
    _count: CashPaymentCountAggregateOutputType | null
    _avg: CashPaymentAvgAggregateOutputType | null
    _sum: CashPaymentSumAggregateOutputType | null
    _min: CashPaymentMinAggregateOutputType | null
    _max: CashPaymentMaxAggregateOutputType | null
  }

  type GetCashPaymentGroupByPayload<T extends CashPaymentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CashPaymentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CashPaymentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CashPaymentGroupByOutputType[P]>
            : GetScalarType<T[P], CashPaymentGroupByOutputType[P]>
        }
      >
    >


  export type CashPaymentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    recoveryId?: boolean
    amount?: boolean
    paymentDate?: boolean
    paymentMethod?: boolean
    remarks?: boolean
    recovery?: boolean | CashRecoveryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashPayment"]>

  export type CashPaymentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    recoveryId?: boolean
    amount?: boolean
    paymentDate?: boolean
    paymentMethod?: boolean
    remarks?: boolean
    recovery?: boolean | CashRecoveryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashPayment"]>

  export type CashPaymentSelectScalar = {
    id?: boolean
    recoveryId?: boolean
    amount?: boolean
    paymentDate?: boolean
    paymentMethod?: boolean
    remarks?: boolean
  }

  export type CashPaymentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    recovery?: boolean | CashRecoveryDefaultArgs<ExtArgs>
  }
  export type CashPaymentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    recovery?: boolean | CashRecoveryDefaultArgs<ExtArgs>
  }

  export type $CashPaymentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CashPayment"
    objects: {
      recovery: Prisma.$CashRecoveryPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      recoveryId: number
      amount: number
      paymentDate: Date
      paymentMethod: string | null
      remarks: string | null
    }, ExtArgs["result"]["cashPayment"]>
    composites: {}
  }

  type CashPaymentGetPayload<S extends boolean | null | undefined | CashPaymentDefaultArgs> = $Result.GetResult<Prisma.$CashPaymentPayload, S>

  type CashPaymentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CashPaymentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CashPaymentCountAggregateInputType | true
    }

  export interface CashPaymentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CashPayment'], meta: { name: 'CashPayment' } }
    /**
     * Find zero or one CashPayment that matches the filter.
     * @param {CashPaymentFindUniqueArgs} args - Arguments to find a CashPayment
     * @example
     * // Get one CashPayment
     * const cashPayment = await prisma.cashPayment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CashPaymentFindUniqueArgs>(args: SelectSubset<T, CashPaymentFindUniqueArgs<ExtArgs>>): Prisma__CashPaymentClient<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CashPayment that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CashPaymentFindUniqueOrThrowArgs} args - Arguments to find a CashPayment
     * @example
     * // Get one CashPayment
     * const cashPayment = await prisma.cashPayment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CashPaymentFindUniqueOrThrowArgs>(args: SelectSubset<T, CashPaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CashPaymentClient<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CashPayment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashPaymentFindFirstArgs} args - Arguments to find a CashPayment
     * @example
     * // Get one CashPayment
     * const cashPayment = await prisma.cashPayment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CashPaymentFindFirstArgs>(args?: SelectSubset<T, CashPaymentFindFirstArgs<ExtArgs>>): Prisma__CashPaymentClient<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CashPayment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashPaymentFindFirstOrThrowArgs} args - Arguments to find a CashPayment
     * @example
     * // Get one CashPayment
     * const cashPayment = await prisma.cashPayment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CashPaymentFindFirstOrThrowArgs>(args?: SelectSubset<T, CashPaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma__CashPaymentClient<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CashPayments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashPaymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CashPayments
     * const cashPayments = await prisma.cashPayment.findMany()
     * 
     * // Get first 10 CashPayments
     * const cashPayments = await prisma.cashPayment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cashPaymentWithIdOnly = await prisma.cashPayment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CashPaymentFindManyArgs>(args?: SelectSubset<T, CashPaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CashPayment.
     * @param {CashPaymentCreateArgs} args - Arguments to create a CashPayment.
     * @example
     * // Create one CashPayment
     * const CashPayment = await prisma.cashPayment.create({
     *   data: {
     *     // ... data to create a CashPayment
     *   }
     * })
     * 
     */
    create<T extends CashPaymentCreateArgs>(args: SelectSubset<T, CashPaymentCreateArgs<ExtArgs>>): Prisma__CashPaymentClient<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CashPayments.
     * @param {CashPaymentCreateManyArgs} args - Arguments to create many CashPayments.
     * @example
     * // Create many CashPayments
     * const cashPayment = await prisma.cashPayment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CashPaymentCreateManyArgs>(args?: SelectSubset<T, CashPaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CashPayments and returns the data saved in the database.
     * @param {CashPaymentCreateManyAndReturnArgs} args - Arguments to create many CashPayments.
     * @example
     * // Create many CashPayments
     * const cashPayment = await prisma.cashPayment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CashPayments and only return the `id`
     * const cashPaymentWithIdOnly = await prisma.cashPayment.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CashPaymentCreateManyAndReturnArgs>(args?: SelectSubset<T, CashPaymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CashPayment.
     * @param {CashPaymentDeleteArgs} args - Arguments to delete one CashPayment.
     * @example
     * // Delete one CashPayment
     * const CashPayment = await prisma.cashPayment.delete({
     *   where: {
     *     // ... filter to delete one CashPayment
     *   }
     * })
     * 
     */
    delete<T extends CashPaymentDeleteArgs>(args: SelectSubset<T, CashPaymentDeleteArgs<ExtArgs>>): Prisma__CashPaymentClient<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CashPayment.
     * @param {CashPaymentUpdateArgs} args - Arguments to update one CashPayment.
     * @example
     * // Update one CashPayment
     * const cashPayment = await prisma.cashPayment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CashPaymentUpdateArgs>(args: SelectSubset<T, CashPaymentUpdateArgs<ExtArgs>>): Prisma__CashPaymentClient<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CashPayments.
     * @param {CashPaymentDeleteManyArgs} args - Arguments to filter CashPayments to delete.
     * @example
     * // Delete a few CashPayments
     * const { count } = await prisma.cashPayment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CashPaymentDeleteManyArgs>(args?: SelectSubset<T, CashPaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CashPayments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashPaymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CashPayments
     * const cashPayment = await prisma.cashPayment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CashPaymentUpdateManyArgs>(args: SelectSubset<T, CashPaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CashPayment.
     * @param {CashPaymentUpsertArgs} args - Arguments to update or create a CashPayment.
     * @example
     * // Update or create a CashPayment
     * const cashPayment = await prisma.cashPayment.upsert({
     *   create: {
     *     // ... data to create a CashPayment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CashPayment we want to update
     *   }
     * })
     */
    upsert<T extends CashPaymentUpsertArgs>(args: SelectSubset<T, CashPaymentUpsertArgs<ExtArgs>>): Prisma__CashPaymentClient<$Result.GetResult<Prisma.$CashPaymentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CashPayments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashPaymentCountArgs} args - Arguments to filter CashPayments to count.
     * @example
     * // Count the number of CashPayments
     * const count = await prisma.cashPayment.count({
     *   where: {
     *     // ... the filter for the CashPayments we want to count
     *   }
     * })
    **/
    count<T extends CashPaymentCountArgs>(
      args?: Subset<T, CashPaymentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CashPaymentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CashPayment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashPaymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CashPaymentAggregateArgs>(args: Subset<T, CashPaymentAggregateArgs>): Prisma.PrismaPromise<GetCashPaymentAggregateType<T>>

    /**
     * Group by CashPayment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashPaymentGroupByArgs} args - Group by arguments.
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
      T extends CashPaymentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CashPaymentGroupByArgs['orderBy'] }
        : { orderBy?: CashPaymentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CashPaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCashPaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CashPayment model
   */
  readonly fields: CashPaymentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CashPayment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CashPaymentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    recovery<T extends CashRecoveryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CashRecoveryDefaultArgs<ExtArgs>>): Prisma__CashRecoveryClient<$Result.GetResult<Prisma.$CashRecoveryPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the CashPayment model
   */ 
  interface CashPaymentFieldRefs {
    readonly id: FieldRef<"CashPayment", 'Int'>
    readonly recoveryId: FieldRef<"CashPayment", 'Int'>
    readonly amount: FieldRef<"CashPayment", 'Int'>
    readonly paymentDate: FieldRef<"CashPayment", 'DateTime'>
    readonly paymentMethod: FieldRef<"CashPayment", 'String'>
    readonly remarks: FieldRef<"CashPayment", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CashPayment findUnique
   */
  export type CashPaymentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
    /**
     * Filter, which CashPayment to fetch.
     */
    where: CashPaymentWhereUniqueInput
  }

  /**
   * CashPayment findUniqueOrThrow
   */
  export type CashPaymentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
    /**
     * Filter, which CashPayment to fetch.
     */
    where: CashPaymentWhereUniqueInput
  }

  /**
   * CashPayment findFirst
   */
  export type CashPaymentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
    /**
     * Filter, which CashPayment to fetch.
     */
    where?: CashPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashPayments to fetch.
     */
    orderBy?: CashPaymentOrderByWithRelationInput | CashPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CashPayments.
     */
    cursor?: CashPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashPayments.
     */
    distinct?: CashPaymentScalarFieldEnum | CashPaymentScalarFieldEnum[]
  }

  /**
   * CashPayment findFirstOrThrow
   */
  export type CashPaymentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
    /**
     * Filter, which CashPayment to fetch.
     */
    where?: CashPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashPayments to fetch.
     */
    orderBy?: CashPaymentOrderByWithRelationInput | CashPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CashPayments.
     */
    cursor?: CashPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashPayments.
     */
    distinct?: CashPaymentScalarFieldEnum | CashPaymentScalarFieldEnum[]
  }

  /**
   * CashPayment findMany
   */
  export type CashPaymentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
    /**
     * Filter, which CashPayments to fetch.
     */
    where?: CashPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashPayments to fetch.
     */
    orderBy?: CashPaymentOrderByWithRelationInput | CashPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CashPayments.
     */
    cursor?: CashPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashPayments.
     */
    skip?: number
    distinct?: CashPaymentScalarFieldEnum | CashPaymentScalarFieldEnum[]
  }

  /**
   * CashPayment create
   */
  export type CashPaymentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
    /**
     * The data needed to create a CashPayment.
     */
    data: XOR<CashPaymentCreateInput, CashPaymentUncheckedCreateInput>
  }

  /**
   * CashPayment createMany
   */
  export type CashPaymentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CashPayments.
     */
    data: CashPaymentCreateManyInput | CashPaymentCreateManyInput[]
  }

  /**
   * CashPayment createManyAndReturn
   */
  export type CashPaymentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CashPayments.
     */
    data: CashPaymentCreateManyInput | CashPaymentCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CashPayment update
   */
  export type CashPaymentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
    /**
     * The data needed to update a CashPayment.
     */
    data: XOR<CashPaymentUpdateInput, CashPaymentUncheckedUpdateInput>
    /**
     * Choose, which CashPayment to update.
     */
    where: CashPaymentWhereUniqueInput
  }

  /**
   * CashPayment updateMany
   */
  export type CashPaymentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CashPayments.
     */
    data: XOR<CashPaymentUpdateManyMutationInput, CashPaymentUncheckedUpdateManyInput>
    /**
     * Filter which CashPayments to update
     */
    where?: CashPaymentWhereInput
  }

  /**
   * CashPayment upsert
   */
  export type CashPaymentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
    /**
     * The filter to search for the CashPayment to update in case it exists.
     */
    where: CashPaymentWhereUniqueInput
    /**
     * In case the CashPayment found by the `where` argument doesn't exist, create a new CashPayment with this data.
     */
    create: XOR<CashPaymentCreateInput, CashPaymentUncheckedCreateInput>
    /**
     * In case the CashPayment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CashPaymentUpdateInput, CashPaymentUncheckedUpdateInput>
  }

  /**
   * CashPayment delete
   */
  export type CashPaymentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
    /**
     * Filter which CashPayment to delete.
     */
    where: CashPaymentWhereUniqueInput
  }

  /**
   * CashPayment deleteMany
   */
  export type CashPaymentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CashPayments to delete
     */
    where?: CashPaymentWhereInput
  }

  /**
   * CashPayment without action
   */
  export type CashPaymentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashPayment
     */
    select?: CashPaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashPaymentInclude<ExtArgs> | null
  }


  /**
   * Model BackupLog
   */

  export type AggregateBackupLog = {
    _count: BackupLogCountAggregateOutputType | null
    _avg: BackupLogAvgAggregateOutputType | null
    _sum: BackupLogSumAggregateOutputType | null
    _min: BackupLogMinAggregateOutputType | null
    _max: BackupLogMaxAggregateOutputType | null
  }

  export type BackupLogAvgAggregateOutputType = {
    id: number | null
    sizeMb: Decimal | null
  }

  export type BackupLogSumAggregateOutputType = {
    id: number | null
    sizeMb: Decimal | null
  }

  export type BackupLogMinAggregateOutputType = {
    id: number | null
    backupPath: string | null
    takenAt: Date | null
    sizeMb: Decimal | null
  }

  export type BackupLogMaxAggregateOutputType = {
    id: number | null
    backupPath: string | null
    takenAt: Date | null
    sizeMb: Decimal | null
  }

  export type BackupLogCountAggregateOutputType = {
    id: number
    backupPath: number
    takenAt: number
    sizeMb: number
    _all: number
  }


  export type BackupLogAvgAggregateInputType = {
    id?: true
    sizeMb?: true
  }

  export type BackupLogSumAggregateInputType = {
    id?: true
    sizeMb?: true
  }

  export type BackupLogMinAggregateInputType = {
    id?: true
    backupPath?: true
    takenAt?: true
    sizeMb?: true
  }

  export type BackupLogMaxAggregateInputType = {
    id?: true
    backupPath?: true
    takenAt?: true
    sizeMb?: true
  }

  export type BackupLogCountAggregateInputType = {
    id?: true
    backupPath?: true
    takenAt?: true
    sizeMb?: true
    _all?: true
  }

  export type BackupLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BackupLog to aggregate.
     */
    where?: BackupLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BackupLogs to fetch.
     */
    orderBy?: BackupLogOrderByWithRelationInput | BackupLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BackupLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BackupLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BackupLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BackupLogs
    **/
    _count?: true | BackupLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BackupLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BackupLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BackupLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BackupLogMaxAggregateInputType
  }

  export type GetBackupLogAggregateType<T extends BackupLogAggregateArgs> = {
        [P in keyof T & keyof AggregateBackupLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBackupLog[P]>
      : GetScalarType<T[P], AggregateBackupLog[P]>
  }




  export type BackupLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BackupLogWhereInput
    orderBy?: BackupLogOrderByWithAggregationInput | BackupLogOrderByWithAggregationInput[]
    by: BackupLogScalarFieldEnum[] | BackupLogScalarFieldEnum
    having?: BackupLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BackupLogCountAggregateInputType | true
    _avg?: BackupLogAvgAggregateInputType
    _sum?: BackupLogSumAggregateInputType
    _min?: BackupLogMinAggregateInputType
    _max?: BackupLogMaxAggregateInputType
  }

  export type BackupLogGroupByOutputType = {
    id: number
    backupPath: string
    takenAt: Date
    sizeMb: Decimal
    _count: BackupLogCountAggregateOutputType | null
    _avg: BackupLogAvgAggregateOutputType | null
    _sum: BackupLogSumAggregateOutputType | null
    _min: BackupLogMinAggregateOutputType | null
    _max: BackupLogMaxAggregateOutputType | null
  }

  type GetBackupLogGroupByPayload<T extends BackupLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BackupLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BackupLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BackupLogGroupByOutputType[P]>
            : GetScalarType<T[P], BackupLogGroupByOutputType[P]>
        }
      >
    >


  export type BackupLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    backupPath?: boolean
    takenAt?: boolean
    sizeMb?: boolean
  }, ExtArgs["result"]["backupLog"]>

  export type BackupLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    backupPath?: boolean
    takenAt?: boolean
    sizeMb?: boolean
  }, ExtArgs["result"]["backupLog"]>

  export type BackupLogSelectScalar = {
    id?: boolean
    backupPath?: boolean
    takenAt?: boolean
    sizeMb?: boolean
  }


  export type $BackupLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BackupLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      backupPath: string
      takenAt: Date
      sizeMb: Prisma.Decimal
    }, ExtArgs["result"]["backupLog"]>
    composites: {}
  }

  type BackupLogGetPayload<S extends boolean | null | undefined | BackupLogDefaultArgs> = $Result.GetResult<Prisma.$BackupLogPayload, S>

  type BackupLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<BackupLogFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: BackupLogCountAggregateInputType | true
    }

  export interface BackupLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BackupLog'], meta: { name: 'BackupLog' } }
    /**
     * Find zero or one BackupLog that matches the filter.
     * @param {BackupLogFindUniqueArgs} args - Arguments to find a BackupLog
     * @example
     * // Get one BackupLog
     * const backupLog = await prisma.backupLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BackupLogFindUniqueArgs>(args: SelectSubset<T, BackupLogFindUniqueArgs<ExtArgs>>): Prisma__BackupLogClient<$Result.GetResult<Prisma.$BackupLogPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one BackupLog that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {BackupLogFindUniqueOrThrowArgs} args - Arguments to find a BackupLog
     * @example
     * // Get one BackupLog
     * const backupLog = await prisma.backupLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BackupLogFindUniqueOrThrowArgs>(args: SelectSubset<T, BackupLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BackupLogClient<$Result.GetResult<Prisma.$BackupLogPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first BackupLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BackupLogFindFirstArgs} args - Arguments to find a BackupLog
     * @example
     * // Get one BackupLog
     * const backupLog = await prisma.backupLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BackupLogFindFirstArgs>(args?: SelectSubset<T, BackupLogFindFirstArgs<ExtArgs>>): Prisma__BackupLogClient<$Result.GetResult<Prisma.$BackupLogPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first BackupLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BackupLogFindFirstOrThrowArgs} args - Arguments to find a BackupLog
     * @example
     * // Get one BackupLog
     * const backupLog = await prisma.backupLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BackupLogFindFirstOrThrowArgs>(args?: SelectSubset<T, BackupLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__BackupLogClient<$Result.GetResult<Prisma.$BackupLogPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more BackupLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BackupLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BackupLogs
     * const backupLogs = await prisma.backupLog.findMany()
     * 
     * // Get first 10 BackupLogs
     * const backupLogs = await prisma.backupLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const backupLogWithIdOnly = await prisma.backupLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BackupLogFindManyArgs>(args?: SelectSubset<T, BackupLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BackupLogPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a BackupLog.
     * @param {BackupLogCreateArgs} args - Arguments to create a BackupLog.
     * @example
     * // Create one BackupLog
     * const BackupLog = await prisma.backupLog.create({
     *   data: {
     *     // ... data to create a BackupLog
     *   }
     * })
     * 
     */
    create<T extends BackupLogCreateArgs>(args: SelectSubset<T, BackupLogCreateArgs<ExtArgs>>): Prisma__BackupLogClient<$Result.GetResult<Prisma.$BackupLogPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many BackupLogs.
     * @param {BackupLogCreateManyArgs} args - Arguments to create many BackupLogs.
     * @example
     * // Create many BackupLogs
     * const backupLog = await prisma.backupLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BackupLogCreateManyArgs>(args?: SelectSubset<T, BackupLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BackupLogs and returns the data saved in the database.
     * @param {BackupLogCreateManyAndReturnArgs} args - Arguments to create many BackupLogs.
     * @example
     * // Create many BackupLogs
     * const backupLog = await prisma.backupLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BackupLogs and only return the `id`
     * const backupLogWithIdOnly = await prisma.backupLog.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BackupLogCreateManyAndReturnArgs>(args?: SelectSubset<T, BackupLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BackupLogPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a BackupLog.
     * @param {BackupLogDeleteArgs} args - Arguments to delete one BackupLog.
     * @example
     * // Delete one BackupLog
     * const BackupLog = await prisma.backupLog.delete({
     *   where: {
     *     // ... filter to delete one BackupLog
     *   }
     * })
     * 
     */
    delete<T extends BackupLogDeleteArgs>(args: SelectSubset<T, BackupLogDeleteArgs<ExtArgs>>): Prisma__BackupLogClient<$Result.GetResult<Prisma.$BackupLogPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one BackupLog.
     * @param {BackupLogUpdateArgs} args - Arguments to update one BackupLog.
     * @example
     * // Update one BackupLog
     * const backupLog = await prisma.backupLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BackupLogUpdateArgs>(args: SelectSubset<T, BackupLogUpdateArgs<ExtArgs>>): Prisma__BackupLogClient<$Result.GetResult<Prisma.$BackupLogPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more BackupLogs.
     * @param {BackupLogDeleteManyArgs} args - Arguments to filter BackupLogs to delete.
     * @example
     * // Delete a few BackupLogs
     * const { count } = await prisma.backupLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BackupLogDeleteManyArgs>(args?: SelectSubset<T, BackupLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BackupLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BackupLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BackupLogs
     * const backupLog = await prisma.backupLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BackupLogUpdateManyArgs>(args: SelectSubset<T, BackupLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one BackupLog.
     * @param {BackupLogUpsertArgs} args - Arguments to update or create a BackupLog.
     * @example
     * // Update or create a BackupLog
     * const backupLog = await prisma.backupLog.upsert({
     *   create: {
     *     // ... data to create a BackupLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BackupLog we want to update
     *   }
     * })
     */
    upsert<T extends BackupLogUpsertArgs>(args: SelectSubset<T, BackupLogUpsertArgs<ExtArgs>>): Prisma__BackupLogClient<$Result.GetResult<Prisma.$BackupLogPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of BackupLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BackupLogCountArgs} args - Arguments to filter BackupLogs to count.
     * @example
     * // Count the number of BackupLogs
     * const count = await prisma.backupLog.count({
     *   where: {
     *     // ... the filter for the BackupLogs we want to count
     *   }
     * })
    **/
    count<T extends BackupLogCountArgs>(
      args?: Subset<T, BackupLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BackupLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BackupLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BackupLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BackupLogAggregateArgs>(args: Subset<T, BackupLogAggregateArgs>): Prisma.PrismaPromise<GetBackupLogAggregateType<T>>

    /**
     * Group by BackupLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BackupLogGroupByArgs} args - Group by arguments.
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
      T extends BackupLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BackupLogGroupByArgs['orderBy'] }
        : { orderBy?: BackupLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BackupLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBackupLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BackupLog model
   */
  readonly fields: BackupLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BackupLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BackupLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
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
   * Fields of the BackupLog model
   */ 
  interface BackupLogFieldRefs {
    readonly id: FieldRef<"BackupLog", 'Int'>
    readonly backupPath: FieldRef<"BackupLog", 'String'>
    readonly takenAt: FieldRef<"BackupLog", 'DateTime'>
    readonly sizeMb: FieldRef<"BackupLog", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * BackupLog findUnique
   */
  export type BackupLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelect<ExtArgs> | null
    /**
     * Filter, which BackupLog to fetch.
     */
    where: BackupLogWhereUniqueInput
  }

  /**
   * BackupLog findUniqueOrThrow
   */
  export type BackupLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelect<ExtArgs> | null
    /**
     * Filter, which BackupLog to fetch.
     */
    where: BackupLogWhereUniqueInput
  }

  /**
   * BackupLog findFirst
   */
  export type BackupLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelect<ExtArgs> | null
    /**
     * Filter, which BackupLog to fetch.
     */
    where?: BackupLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BackupLogs to fetch.
     */
    orderBy?: BackupLogOrderByWithRelationInput | BackupLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BackupLogs.
     */
    cursor?: BackupLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BackupLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BackupLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BackupLogs.
     */
    distinct?: BackupLogScalarFieldEnum | BackupLogScalarFieldEnum[]
  }

  /**
   * BackupLog findFirstOrThrow
   */
  export type BackupLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelect<ExtArgs> | null
    /**
     * Filter, which BackupLog to fetch.
     */
    where?: BackupLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BackupLogs to fetch.
     */
    orderBy?: BackupLogOrderByWithRelationInput | BackupLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BackupLogs.
     */
    cursor?: BackupLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BackupLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BackupLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BackupLogs.
     */
    distinct?: BackupLogScalarFieldEnum | BackupLogScalarFieldEnum[]
  }

  /**
   * BackupLog findMany
   */
  export type BackupLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelect<ExtArgs> | null
    /**
     * Filter, which BackupLogs to fetch.
     */
    where?: BackupLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BackupLogs to fetch.
     */
    orderBy?: BackupLogOrderByWithRelationInput | BackupLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BackupLogs.
     */
    cursor?: BackupLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BackupLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BackupLogs.
     */
    skip?: number
    distinct?: BackupLogScalarFieldEnum | BackupLogScalarFieldEnum[]
  }

  /**
   * BackupLog create
   */
  export type BackupLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelect<ExtArgs> | null
    /**
     * The data needed to create a BackupLog.
     */
    data: XOR<BackupLogCreateInput, BackupLogUncheckedCreateInput>
  }

  /**
   * BackupLog createMany
   */
  export type BackupLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BackupLogs.
     */
    data: BackupLogCreateManyInput | BackupLogCreateManyInput[]
  }

  /**
   * BackupLog createManyAndReturn
   */
  export type BackupLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many BackupLogs.
     */
    data: BackupLogCreateManyInput | BackupLogCreateManyInput[]
  }

  /**
   * BackupLog update
   */
  export type BackupLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelect<ExtArgs> | null
    /**
     * The data needed to update a BackupLog.
     */
    data: XOR<BackupLogUpdateInput, BackupLogUncheckedUpdateInput>
    /**
     * Choose, which BackupLog to update.
     */
    where: BackupLogWhereUniqueInput
  }

  /**
   * BackupLog updateMany
   */
  export type BackupLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BackupLogs.
     */
    data: XOR<BackupLogUpdateManyMutationInput, BackupLogUncheckedUpdateManyInput>
    /**
     * Filter which BackupLogs to update
     */
    where?: BackupLogWhereInput
  }

  /**
   * BackupLog upsert
   */
  export type BackupLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelect<ExtArgs> | null
    /**
     * The filter to search for the BackupLog to update in case it exists.
     */
    where: BackupLogWhereUniqueInput
    /**
     * In case the BackupLog found by the `where` argument doesn't exist, create a new BackupLog with this data.
     */
    create: XOR<BackupLogCreateInput, BackupLogUncheckedCreateInput>
    /**
     * In case the BackupLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BackupLogUpdateInput, BackupLogUncheckedUpdateInput>
  }

  /**
   * BackupLog delete
   */
  export type BackupLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelect<ExtArgs> | null
    /**
     * Filter which BackupLog to delete.
     */
    where: BackupLogWhereUniqueInput
  }

  /**
   * BackupLog deleteMany
   */
  export type BackupLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BackupLogs to delete
     */
    where?: BackupLogWhereInput
  }

  /**
   * BackupLog without action
   */
  export type BackupLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BackupLog
     */
    select?: BackupLogSelect<ExtArgs> | null
  }


  /**
   * Model AuditLog
   */

  export type AggregateAuditLog = {
    _count: AuditLogCountAggregateOutputType | null
    _avg: AuditLogAvgAggregateOutputType | null
    _sum: AuditLogSumAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  export type AuditLogAvgAggregateOutputType = {
    id: number | null
    entityId: number | null
  }

  export type AuditLogSumAggregateOutputType = {
    id: number | null
    entityId: number | null
  }

  export type AuditLogMinAggregateOutputType = {
    id: number | null
    action: string | null
    entity: string | null
    entityId: number | null
    details: string | null
    performedBy: string | null
    createdAt: Date | null
  }

  export type AuditLogMaxAggregateOutputType = {
    id: number | null
    action: string | null
    entity: string | null
    entityId: number | null
    details: string | null
    performedBy: string | null
    createdAt: Date | null
  }

  export type AuditLogCountAggregateOutputType = {
    id: number
    action: number
    entity: number
    entityId: number
    details: number
    performedBy: number
    createdAt: number
    _all: number
  }


  export type AuditLogAvgAggregateInputType = {
    id?: true
    entityId?: true
  }

  export type AuditLogSumAggregateInputType = {
    id?: true
    entityId?: true
  }

  export type AuditLogMinAggregateInputType = {
    id?: true
    action?: true
    entity?: true
    entityId?: true
    details?: true
    performedBy?: true
    createdAt?: true
  }

  export type AuditLogMaxAggregateInputType = {
    id?: true
    action?: true
    entity?: true
    entityId?: true
    details?: true
    performedBy?: true
    createdAt?: true
  }

  export type AuditLogCountAggregateInputType = {
    id?: true
    action?: true
    entity?: true
    entityId?: true
    details?: true
    performedBy?: true
    createdAt?: true
    _all?: true
  }

  export type AuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLog to aggregate.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditLogs
    **/
    _count?: true | AuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AuditLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AuditLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditLogMaxAggregateInputType
  }

  export type GetAuditLogAggregateType<T extends AuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditLog[P]>
      : GetScalarType<T[P], AggregateAuditLog[P]>
  }




  export type AuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithAggregationInput | AuditLogOrderByWithAggregationInput[]
    by: AuditLogScalarFieldEnum[] | AuditLogScalarFieldEnum
    having?: AuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditLogCountAggregateInputType | true
    _avg?: AuditLogAvgAggregateInputType
    _sum?: AuditLogSumAggregateInputType
    _min?: AuditLogMinAggregateInputType
    _max?: AuditLogMaxAggregateInputType
  }

  export type AuditLogGroupByOutputType = {
    id: number
    action: string
    entity: string
    entityId: number | null
    details: string | null
    performedBy: string
    createdAt: Date
    _count: AuditLogCountAggregateOutputType | null
    _avg: AuditLogAvgAggregateOutputType | null
    _sum: AuditLogSumAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  type GetAuditLogGroupByPayload<T extends AuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    action?: boolean
    entity?: boolean
    entityId?: boolean
    details?: boolean
    performedBy?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    action?: boolean
    entity?: boolean
    entityId?: boolean
    details?: boolean
    performedBy?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectScalar = {
    id?: boolean
    action?: boolean
    entity?: boolean
    entityId?: boolean
    details?: boolean
    performedBy?: boolean
    createdAt?: boolean
  }


  export type $AuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      action: string
      entity: string
      entityId: number | null
      details: string | null
      performedBy: string
      createdAt: Date
    }, ExtArgs["result"]["auditLog"]>
    composites: {}
  }

  type AuditLogGetPayload<S extends boolean | null | undefined | AuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuditLogPayload, S>

  type AuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AuditLogFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AuditLogCountAggregateInputType | true
    }

  export interface AuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditLog'], meta: { name: 'AuditLog' } }
    /**
     * Find zero or one AuditLog that matches the filter.
     * @param {AuditLogFindUniqueArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditLogFindUniqueArgs>(args: SelectSubset<T, AuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one AuditLog that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first AuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditLogFindFirstArgs>(args?: SelectSubset<T, AuditLogFindFirstArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first AuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more AuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditLogs
     * const auditLogs = await prisma.auditLog.findMany()
     * 
     * // Get first 10 AuditLogs
     * const auditLogs = await prisma.auditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditLogFindManyArgs>(args?: SelectSubset<T, AuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a AuditLog.
     * @param {AuditLogCreateArgs} args - Arguments to create a AuditLog.
     * @example
     * // Create one AuditLog
     * const AuditLog = await prisma.auditLog.create({
     *   data: {
     *     // ... data to create a AuditLog
     *   }
     * })
     * 
     */
    create<T extends AuditLogCreateArgs>(args: SelectSubset<T, AuditLogCreateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many AuditLogs.
     * @param {AuditLogCreateManyArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditLogCreateManyArgs>(args?: SelectSubset<T, AuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuditLogs and returns the data saved in the database.
     * @param {AuditLogCreateManyAndReturnArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a AuditLog.
     * @param {AuditLogDeleteArgs} args - Arguments to delete one AuditLog.
     * @example
     * // Delete one AuditLog
     * const AuditLog = await prisma.auditLog.delete({
     *   where: {
     *     // ... filter to delete one AuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuditLogDeleteArgs>(args: SelectSubset<T, AuditLogDeleteArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one AuditLog.
     * @param {AuditLogUpdateArgs} args - Arguments to update one AuditLog.
     * @example
     * // Update one AuditLog
     * const auditLog = await prisma.auditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditLogUpdateArgs>(args: SelectSubset<T, AuditLogUpdateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more AuditLogs.
     * @param {AuditLogDeleteManyArgs} args - Arguments to filter AuditLogs to delete.
     * @example
     * // Delete a few AuditLogs
     * const { count } = await prisma.auditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditLogDeleteManyArgs>(args?: SelectSubset<T, AuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditLogUpdateManyArgs>(args: SelectSubset<T, AuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AuditLog.
     * @param {AuditLogUpsertArgs} args - Arguments to update or create a AuditLog.
     * @example
     * // Update or create a AuditLog
     * const auditLog = await prisma.auditLog.upsert({
     *   create: {
     *     // ... data to create a AuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuditLogUpsertArgs>(args: SelectSubset<T, AuditLogUpsertArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogCountArgs} args - Arguments to filter AuditLogs to count.
     * @example
     * // Count the number of AuditLogs
     * const count = await prisma.auditLog.count({
     *   where: {
     *     // ... the filter for the AuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuditLogCountArgs>(
      args?: Subset<T, AuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AuditLogAggregateArgs>(args: Subset<T, AuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuditLogAggregateType<T>>

    /**
     * Group by AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogGroupByArgs} args - Group by arguments.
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
      T extends AuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuditLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditLog model
   */
  readonly fields: AuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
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
   * Fields of the AuditLog model
   */ 
  interface AuditLogFieldRefs {
    readonly id: FieldRef<"AuditLog", 'Int'>
    readonly action: FieldRef<"AuditLog", 'String'>
    readonly entity: FieldRef<"AuditLog", 'String'>
    readonly entityId: FieldRef<"AuditLog", 'Int'>
    readonly details: FieldRef<"AuditLog", 'String'>
    readonly performedBy: FieldRef<"AuditLog", 'String'>
    readonly createdAt: FieldRef<"AuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditLog findUnique
   */
  export type AuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findUniqueOrThrow
   */
  export type AuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findFirst
   */
  export type AuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findFirstOrThrow
   */
  export type AuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findMany
   */
  export type AuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Filter, which AuditLogs to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog create
   */
  export type AuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * The data needed to create a AuditLog.
     */
    data: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
  }

  /**
   * AuditLog createMany
   */
  export type AuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
  }

  /**
   * AuditLog createManyAndReturn
   */
  export type AuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
  }

  /**
   * AuditLog update
   */
  export type AuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * The data needed to update a AuditLog.
     */
    data: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuditLog to update.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog updateMany
   */
  export type AuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
  }

  /**
   * AuditLog upsert
   */
  export type AuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * The filter to search for the AuditLog to update in case it exists.
     */
    where: AuditLogWhereUniqueInput
    /**
     * In case the AuditLog found by the `where` argument doesn't exist, create a new AuditLog with this data.
     */
    create: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
    /**
     * In case the AuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
  }

  /**
   * AuditLog delete
   */
  export type AuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Filter which AuditLog to delete.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog deleteMany
   */
  export type AuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLogs to delete
     */
    where?: AuditLogWhereInput
  }

  /**
   * AuditLog without action
   */
  export type AuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
  }


  /**
   * Model Expense
   */

  export type AggregateExpense = {
    _count: ExpenseCountAggregateOutputType | null
    _avg: ExpenseAvgAggregateOutputType | null
    _sum: ExpenseSumAggregateOutputType | null
    _min: ExpenseMinAggregateOutputType | null
    _max: ExpenseMaxAggregateOutputType | null
  }

  export type ExpenseAvgAggregateOutputType = {
    id: number | null
    amount: number | null
  }

  export type ExpenseSumAggregateOutputType = {
    id: number | null
    amount: number | null
  }

  export type ExpenseMinAggregateOutputType = {
    id: number | null
    description: string | null
    amount: number | null
    icon: string | null
    category: string | null
    expenseDate: Date | null
    createdAt: Date | null
  }

  export type ExpenseMaxAggregateOutputType = {
    id: number | null
    description: string | null
    amount: number | null
    icon: string | null
    category: string | null
    expenseDate: Date | null
    createdAt: Date | null
  }

  export type ExpenseCountAggregateOutputType = {
    id: number
    description: number
    amount: number
    icon: number
    category: number
    expenseDate: number
    createdAt: number
    _all: number
  }


  export type ExpenseAvgAggregateInputType = {
    id?: true
    amount?: true
  }

  export type ExpenseSumAggregateInputType = {
    id?: true
    amount?: true
  }

  export type ExpenseMinAggregateInputType = {
    id?: true
    description?: true
    amount?: true
    icon?: true
    category?: true
    expenseDate?: true
    createdAt?: true
  }

  export type ExpenseMaxAggregateInputType = {
    id?: true
    description?: true
    amount?: true
    icon?: true
    category?: true
    expenseDate?: true
    createdAt?: true
  }

  export type ExpenseCountAggregateInputType = {
    id?: true
    description?: true
    amount?: true
    icon?: true
    category?: true
    expenseDate?: true
    createdAt?: true
    _all?: true
  }

  export type ExpenseAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Expense to aggregate.
     */
    where?: ExpenseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Expenses to fetch.
     */
    orderBy?: ExpenseOrderByWithRelationInput | ExpenseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExpenseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Expenses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Expenses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Expenses
    **/
    _count?: true | ExpenseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExpenseAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExpenseSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExpenseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExpenseMaxAggregateInputType
  }

  export type GetExpenseAggregateType<T extends ExpenseAggregateArgs> = {
        [P in keyof T & keyof AggregateExpense]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExpense[P]>
      : GetScalarType<T[P], AggregateExpense[P]>
  }




  export type ExpenseGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExpenseWhereInput
    orderBy?: ExpenseOrderByWithAggregationInput | ExpenseOrderByWithAggregationInput[]
    by: ExpenseScalarFieldEnum[] | ExpenseScalarFieldEnum
    having?: ExpenseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExpenseCountAggregateInputType | true
    _avg?: ExpenseAvgAggregateInputType
    _sum?: ExpenseSumAggregateInputType
    _min?: ExpenseMinAggregateInputType
    _max?: ExpenseMaxAggregateInputType
  }

  export type ExpenseGroupByOutputType = {
    id: number
    description: string
    amount: number
    icon: string
    category: string
    expenseDate: Date
    createdAt: Date
    _count: ExpenseCountAggregateOutputType | null
    _avg: ExpenseAvgAggregateOutputType | null
    _sum: ExpenseSumAggregateOutputType | null
    _min: ExpenseMinAggregateOutputType | null
    _max: ExpenseMaxAggregateOutputType | null
  }

  type GetExpenseGroupByPayload<T extends ExpenseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExpenseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExpenseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExpenseGroupByOutputType[P]>
            : GetScalarType<T[P], ExpenseGroupByOutputType[P]>
        }
      >
    >


  export type ExpenseSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    amount?: boolean
    icon?: boolean
    category?: boolean
    expenseDate?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["expense"]>

  export type ExpenseSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    amount?: boolean
    icon?: boolean
    category?: boolean
    expenseDate?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["expense"]>

  export type ExpenseSelectScalar = {
    id?: boolean
    description?: boolean
    amount?: boolean
    icon?: boolean
    category?: boolean
    expenseDate?: boolean
    createdAt?: boolean
  }


  export type $ExpensePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Expense"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      description: string
      amount: number
      icon: string
      category: string
      expenseDate: Date
      createdAt: Date
    }, ExtArgs["result"]["expense"]>
    composites: {}
  }

  type ExpenseGetPayload<S extends boolean | null | undefined | ExpenseDefaultArgs> = $Result.GetResult<Prisma.$ExpensePayload, S>

  type ExpenseCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ExpenseFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ExpenseCountAggregateInputType | true
    }

  export interface ExpenseDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Expense'], meta: { name: 'Expense' } }
    /**
     * Find zero or one Expense that matches the filter.
     * @param {ExpenseFindUniqueArgs} args - Arguments to find a Expense
     * @example
     * // Get one Expense
     * const expense = await prisma.expense.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExpenseFindUniqueArgs>(args: SelectSubset<T, ExpenseFindUniqueArgs<ExtArgs>>): Prisma__ExpenseClient<$Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Expense that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ExpenseFindUniqueOrThrowArgs} args - Arguments to find a Expense
     * @example
     * // Get one Expense
     * const expense = await prisma.expense.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExpenseFindUniqueOrThrowArgs>(args: SelectSubset<T, ExpenseFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExpenseClient<$Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Expense that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExpenseFindFirstArgs} args - Arguments to find a Expense
     * @example
     * // Get one Expense
     * const expense = await prisma.expense.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExpenseFindFirstArgs>(args?: SelectSubset<T, ExpenseFindFirstArgs<ExtArgs>>): Prisma__ExpenseClient<$Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Expense that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExpenseFindFirstOrThrowArgs} args - Arguments to find a Expense
     * @example
     * // Get one Expense
     * const expense = await prisma.expense.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExpenseFindFirstOrThrowArgs>(args?: SelectSubset<T, ExpenseFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExpenseClient<$Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Expenses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExpenseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Expenses
     * const expenses = await prisma.expense.findMany()
     * 
     * // Get first 10 Expenses
     * const expenses = await prisma.expense.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const expenseWithIdOnly = await prisma.expense.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExpenseFindManyArgs>(args?: SelectSubset<T, ExpenseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Expense.
     * @param {ExpenseCreateArgs} args - Arguments to create a Expense.
     * @example
     * // Create one Expense
     * const Expense = await prisma.expense.create({
     *   data: {
     *     // ... data to create a Expense
     *   }
     * })
     * 
     */
    create<T extends ExpenseCreateArgs>(args: SelectSubset<T, ExpenseCreateArgs<ExtArgs>>): Prisma__ExpenseClient<$Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Expenses.
     * @param {ExpenseCreateManyArgs} args - Arguments to create many Expenses.
     * @example
     * // Create many Expenses
     * const expense = await prisma.expense.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExpenseCreateManyArgs>(args?: SelectSubset<T, ExpenseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Expenses and returns the data saved in the database.
     * @param {ExpenseCreateManyAndReturnArgs} args - Arguments to create many Expenses.
     * @example
     * // Create many Expenses
     * const expense = await prisma.expense.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Expenses and only return the `id`
     * const expenseWithIdOnly = await prisma.expense.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExpenseCreateManyAndReturnArgs>(args?: SelectSubset<T, ExpenseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Expense.
     * @param {ExpenseDeleteArgs} args - Arguments to delete one Expense.
     * @example
     * // Delete one Expense
     * const Expense = await prisma.expense.delete({
     *   where: {
     *     // ... filter to delete one Expense
     *   }
     * })
     * 
     */
    delete<T extends ExpenseDeleteArgs>(args: SelectSubset<T, ExpenseDeleteArgs<ExtArgs>>): Prisma__ExpenseClient<$Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Expense.
     * @param {ExpenseUpdateArgs} args - Arguments to update one Expense.
     * @example
     * // Update one Expense
     * const expense = await prisma.expense.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExpenseUpdateArgs>(args: SelectSubset<T, ExpenseUpdateArgs<ExtArgs>>): Prisma__ExpenseClient<$Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Expenses.
     * @param {ExpenseDeleteManyArgs} args - Arguments to filter Expenses to delete.
     * @example
     * // Delete a few Expenses
     * const { count } = await prisma.expense.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExpenseDeleteManyArgs>(args?: SelectSubset<T, ExpenseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Expenses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExpenseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Expenses
     * const expense = await prisma.expense.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExpenseUpdateManyArgs>(args: SelectSubset<T, ExpenseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Expense.
     * @param {ExpenseUpsertArgs} args - Arguments to update or create a Expense.
     * @example
     * // Update or create a Expense
     * const expense = await prisma.expense.upsert({
     *   create: {
     *     // ... data to create a Expense
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Expense we want to update
     *   }
     * })
     */
    upsert<T extends ExpenseUpsertArgs>(args: SelectSubset<T, ExpenseUpsertArgs<ExtArgs>>): Prisma__ExpenseClient<$Result.GetResult<Prisma.$ExpensePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Expenses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExpenseCountArgs} args - Arguments to filter Expenses to count.
     * @example
     * // Count the number of Expenses
     * const count = await prisma.expense.count({
     *   where: {
     *     // ... the filter for the Expenses we want to count
     *   }
     * })
    **/
    count<T extends ExpenseCountArgs>(
      args?: Subset<T, ExpenseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExpenseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Expense.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExpenseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ExpenseAggregateArgs>(args: Subset<T, ExpenseAggregateArgs>): Prisma.PrismaPromise<GetExpenseAggregateType<T>>

    /**
     * Group by Expense.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExpenseGroupByArgs} args - Group by arguments.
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
      T extends ExpenseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExpenseGroupByArgs['orderBy'] }
        : { orderBy?: ExpenseGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ExpenseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExpenseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Expense model
   */
  readonly fields: ExpenseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Expense.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExpenseClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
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
   * Fields of the Expense model
   */ 
  interface ExpenseFieldRefs {
    readonly id: FieldRef<"Expense", 'Int'>
    readonly description: FieldRef<"Expense", 'String'>
    readonly amount: FieldRef<"Expense", 'Int'>
    readonly icon: FieldRef<"Expense", 'String'>
    readonly category: FieldRef<"Expense", 'String'>
    readonly expenseDate: FieldRef<"Expense", 'DateTime'>
    readonly createdAt: FieldRef<"Expense", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Expense findUnique
   */
  export type ExpenseFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelect<ExtArgs> | null
    /**
     * Filter, which Expense to fetch.
     */
    where: ExpenseWhereUniqueInput
  }

  /**
   * Expense findUniqueOrThrow
   */
  export type ExpenseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelect<ExtArgs> | null
    /**
     * Filter, which Expense to fetch.
     */
    where: ExpenseWhereUniqueInput
  }

  /**
   * Expense findFirst
   */
  export type ExpenseFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelect<ExtArgs> | null
    /**
     * Filter, which Expense to fetch.
     */
    where?: ExpenseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Expenses to fetch.
     */
    orderBy?: ExpenseOrderByWithRelationInput | ExpenseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Expenses.
     */
    cursor?: ExpenseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Expenses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Expenses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Expenses.
     */
    distinct?: ExpenseScalarFieldEnum | ExpenseScalarFieldEnum[]
  }

  /**
   * Expense findFirstOrThrow
   */
  export type ExpenseFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelect<ExtArgs> | null
    /**
     * Filter, which Expense to fetch.
     */
    where?: ExpenseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Expenses to fetch.
     */
    orderBy?: ExpenseOrderByWithRelationInput | ExpenseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Expenses.
     */
    cursor?: ExpenseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Expenses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Expenses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Expenses.
     */
    distinct?: ExpenseScalarFieldEnum | ExpenseScalarFieldEnum[]
  }

  /**
   * Expense findMany
   */
  export type ExpenseFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelect<ExtArgs> | null
    /**
     * Filter, which Expenses to fetch.
     */
    where?: ExpenseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Expenses to fetch.
     */
    orderBy?: ExpenseOrderByWithRelationInput | ExpenseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Expenses.
     */
    cursor?: ExpenseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Expenses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Expenses.
     */
    skip?: number
    distinct?: ExpenseScalarFieldEnum | ExpenseScalarFieldEnum[]
  }

  /**
   * Expense create
   */
  export type ExpenseCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelect<ExtArgs> | null
    /**
     * The data needed to create a Expense.
     */
    data: XOR<ExpenseCreateInput, ExpenseUncheckedCreateInput>
  }

  /**
   * Expense createMany
   */
  export type ExpenseCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Expenses.
     */
    data: ExpenseCreateManyInput | ExpenseCreateManyInput[]
  }

  /**
   * Expense createManyAndReturn
   */
  export type ExpenseCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Expenses.
     */
    data: ExpenseCreateManyInput | ExpenseCreateManyInput[]
  }

  /**
   * Expense update
   */
  export type ExpenseUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelect<ExtArgs> | null
    /**
     * The data needed to update a Expense.
     */
    data: XOR<ExpenseUpdateInput, ExpenseUncheckedUpdateInput>
    /**
     * Choose, which Expense to update.
     */
    where: ExpenseWhereUniqueInput
  }

  /**
   * Expense updateMany
   */
  export type ExpenseUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Expenses.
     */
    data: XOR<ExpenseUpdateManyMutationInput, ExpenseUncheckedUpdateManyInput>
    /**
     * Filter which Expenses to update
     */
    where?: ExpenseWhereInput
  }

  /**
   * Expense upsert
   */
  export type ExpenseUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelect<ExtArgs> | null
    /**
     * The filter to search for the Expense to update in case it exists.
     */
    where: ExpenseWhereUniqueInput
    /**
     * In case the Expense found by the `where` argument doesn't exist, create a new Expense with this data.
     */
    create: XOR<ExpenseCreateInput, ExpenseUncheckedCreateInput>
    /**
     * In case the Expense was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExpenseUpdateInput, ExpenseUncheckedUpdateInput>
  }

  /**
   * Expense delete
   */
  export type ExpenseDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelect<ExtArgs> | null
    /**
     * Filter which Expense to delete.
     */
    where: ExpenseWhereUniqueInput
  }

  /**
   * Expense deleteMany
   */
  export type ExpenseDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Expenses to delete
     */
    where?: ExpenseWhereInput
  }

  /**
   * Expense without action
   */
  export type ExpenseDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Expense
     */
    select?: ExpenseSelect<ExtArgs> | null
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
    username: 'username',
    passwordHash: 'passwordHash',
    role: 'role',
    createdAt: 'createdAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const CityScalarFieldEnum: {
    id: 'id',
    name: 'name',
    isActive: 'isActive',
    deliveryChargeType: 'deliveryChargeType',
    deliveryChargePercent: 'deliveryChargePercent',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CityScalarFieldEnum = (typeof CityScalarFieldEnum)[keyof typeof CityScalarFieldEnum]


  export const PartyScalarFieldEnum: {
    id: 'id',
    name: 'name',
    cityId: 'cityId',
    itemId: 'itemId',
    subItemId: 'subItemId',
    rent: 'rent',
    labor: 'labor',
    biltyCharges: 'biltyCharges',
    tt: 'tt',
    partyType: 'partyType',
    ttEnabled: 'ttEnabled',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PartyScalarFieldEnum = (typeof PartyScalarFieldEnum)[keyof typeof PartyScalarFieldEnum]


  export const ItemScalarFieldEnum: {
    id: 'id',
    name: 'name',
    chargeBy: 'chargeBy',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ItemScalarFieldEnum = (typeof ItemScalarFieldEnum)[keyof typeof ItemScalarFieldEnum]


  export const SubItemScalarFieldEnum: {
    id: 'id',
    name: 'name',
    itemId: 'itemId',
    isActive: 'isActive',
    createdAt: 'createdAt'
  };

  export type SubItemScalarFieldEnum = (typeof SubItemScalarFieldEnum)[keyof typeof SubItemScalarFieldEnum]


  export const GeneralRateScalarFieldEnum: {
    id: 'id',
    cityId: 'cityId',
    itemId: 'itemId',
    rentRate: 'rentRate',
    laborRate: 'laborRate',
    biltyCharges: 'biltyCharges',
    tt: 'tt',
    subItemId: 'subItemId'
  };

  export type GeneralRateScalarFieldEnum = (typeof GeneralRateScalarFieldEnum)[keyof typeof GeneralRateScalarFieldEnum]


  export const RateHistoryScalarFieldEnum: {
    id: 'id',
    itemId: 'itemId',
    cityId: 'cityId',
    partyId: 'partyId',
    oldRent: 'oldRent',
    newRent: 'newRent',
    oldLabor: 'oldLabor',
    newLabor: 'newLabor',
    changedBy: 'changedBy',
    createdAt: 'createdAt'
  };

  export type RateHistoryScalarFieldEnum = (typeof RateHistoryScalarFieldEnum)[keyof typeof RateHistoryScalarFieldEnum]


  export const VoucherScalarFieldEnum: {
    id: 'id',
    voucherDate: 'voucherDate',
    vehicleNumber: 'vehicleNumber',
    driverName: 'driverName',
    cityId: 'cityId',
    status: 'status',
    isPaid: 'isPaid',
    totalRent: 'totalRent',
    totalLabor: 'totalLabor',
    totalBiltyCharges: 'totalBiltyCharges',
    totalTt: 'totalTt',
    totalAdvance: 'totalAdvance',
    totalCommission: 'totalCommission',
    deliveryCharges: 'deliveryCharges',
    laborTip: 'laborTip',
    vehicleRent: 'vehicleRent',
    grandTotal: 'grandTotal',
    cancelReason: 'cancelReason',
    dayClosedAt: 'dayClosedAt',
    createdAt: 'createdAt'
  };

  export type VoucherScalarFieldEnum = (typeof VoucherScalarFieldEnum)[keyof typeof VoucherScalarFieldEnum]


  export const BiltyScalarFieldEnum: {
    id: 'id',
    biltyNumber: 'biltyNumber',
    biltyDate: 'biltyDate',
    voucherId: 'voucherId',
    cityId: 'cityId',
    partyId: 'partyId',
    itemId: 'itemId',
    subCity: 'subCity',
    senderName: 'senderName',
    quantity: 'quantity',
    weightQty: 'weightQty',
    rent: 'rent',
    labor: 'labor',
    biltyCharges: 'biltyCharges',
    tt: 'tt',
    advance: 'advance',
    commission: 'commission',
    isFree: 'isFree',
    isPaid: 'isPaid',
    status: 'status',
    cancelReason: 'cancelReason',
    createdAt: 'createdAt'
  };

  export type BiltyScalarFieldEnum = (typeof BiltyScalarFieldEnum)[keyof typeof BiltyScalarFieldEnum]


  export const CashRecoveryScalarFieldEnum: {
    id: 'id',
    voucherId: 'voucherId',
    expectedAmount: 'expectedAmount',
    receivedAmount: 'receivedAmount',
    remaining: 'remaining',
    status: 'status',
    updatedAt: 'updatedAt'
  };

  export type CashRecoveryScalarFieldEnum = (typeof CashRecoveryScalarFieldEnum)[keyof typeof CashRecoveryScalarFieldEnum]


  export const CashPaymentScalarFieldEnum: {
    id: 'id',
    recoveryId: 'recoveryId',
    amount: 'amount',
    paymentDate: 'paymentDate',
    paymentMethod: 'paymentMethod',
    remarks: 'remarks'
  };

  export type CashPaymentScalarFieldEnum = (typeof CashPaymentScalarFieldEnum)[keyof typeof CashPaymentScalarFieldEnum]


  export const BackupLogScalarFieldEnum: {
    id: 'id',
    backupPath: 'backupPath',
    takenAt: 'takenAt',
    sizeMb: 'sizeMb'
  };

  export type BackupLogScalarFieldEnum = (typeof BackupLogScalarFieldEnum)[keyof typeof BackupLogScalarFieldEnum]


  export const AuditLogScalarFieldEnum: {
    id: 'id',
    action: 'action',
    entity: 'entity',
    entityId: 'entityId',
    details: 'details',
    performedBy: 'performedBy',
    createdAt: 'createdAt'
  };

  export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum]


  export const ExpenseScalarFieldEnum: {
    id: 'id',
    description: 'description',
    amount: 'amount',
    icon: 'icon',
    category: 'category',
    expenseDate: 'expenseDate',
    createdAt: 'createdAt'
  };

  export type ExpenseScalarFieldEnum = (typeof ExpenseScalarFieldEnum)[keyof typeof ExpenseScalarFieldEnum]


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
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    username?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    username?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    passwordHash?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
  }, "id" | "username">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    username?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringWithAggregatesFilter<"User"> | string
    role?: StringWithAggregatesFilter<"User"> | string
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type CityWhereInput = {
    AND?: CityWhereInput | CityWhereInput[]
    OR?: CityWhereInput[]
    NOT?: CityWhereInput | CityWhereInput[]
    id?: IntFilter<"City"> | number
    name?: StringFilter<"City"> | string
    isActive?: BoolFilter<"City"> | boolean
    deliveryChargeType?: StringFilter<"City"> | string
    deliveryChargePercent?: IntFilter<"City"> | number
    createdAt?: DateTimeFilter<"City"> | Date | string
    updatedAt?: DateTimeFilter<"City"> | Date | string
    generalRates?: GeneralRateListRelationFilter
    vouchers?: VoucherListRelationFilter
    bilties?: BiltyListRelationFilter
    parties?: PartyListRelationFilter
  }

  export type CityOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    isActive?: SortOrder
    deliveryChargeType?: SortOrder
    deliveryChargePercent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    generalRates?: GeneralRateOrderByRelationAggregateInput
    vouchers?: VoucherOrderByRelationAggregateInput
    bilties?: BiltyOrderByRelationAggregateInput
    parties?: PartyOrderByRelationAggregateInput
  }

  export type CityWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: CityWhereInput | CityWhereInput[]
    OR?: CityWhereInput[]
    NOT?: CityWhereInput | CityWhereInput[]
    name?: StringFilter<"City"> | string
    isActive?: BoolFilter<"City"> | boolean
    deliveryChargeType?: StringFilter<"City"> | string
    deliveryChargePercent?: IntFilter<"City"> | number
    createdAt?: DateTimeFilter<"City"> | Date | string
    updatedAt?: DateTimeFilter<"City"> | Date | string
    generalRates?: GeneralRateListRelationFilter
    vouchers?: VoucherListRelationFilter
    bilties?: BiltyListRelationFilter
    parties?: PartyListRelationFilter
  }, "id">

  export type CityOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    isActive?: SortOrder
    deliveryChargeType?: SortOrder
    deliveryChargePercent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CityCountOrderByAggregateInput
    _avg?: CityAvgOrderByAggregateInput
    _max?: CityMaxOrderByAggregateInput
    _min?: CityMinOrderByAggregateInput
    _sum?: CitySumOrderByAggregateInput
  }

  export type CityScalarWhereWithAggregatesInput = {
    AND?: CityScalarWhereWithAggregatesInput | CityScalarWhereWithAggregatesInput[]
    OR?: CityScalarWhereWithAggregatesInput[]
    NOT?: CityScalarWhereWithAggregatesInput | CityScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"City"> | number
    name?: StringWithAggregatesFilter<"City"> | string
    isActive?: BoolWithAggregatesFilter<"City"> | boolean
    deliveryChargeType?: StringWithAggregatesFilter<"City"> | string
    deliveryChargePercent?: IntWithAggregatesFilter<"City"> | number
    createdAt?: DateTimeWithAggregatesFilter<"City"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"City"> | Date | string
  }

  export type PartyWhereInput = {
    AND?: PartyWhereInput | PartyWhereInput[]
    OR?: PartyWhereInput[]
    NOT?: PartyWhereInput | PartyWhereInput[]
    id?: IntFilter<"Party"> | number
    name?: StringFilter<"Party"> | string
    cityId?: IntFilter<"Party"> | number
    itemId?: IntNullableFilter<"Party"> | number | null
    subItemId?: IntNullableFilter<"Party"> | number | null
    rent?: IntFilter<"Party"> | number
    labor?: IntFilter<"Party"> | number
    biltyCharges?: IntFilter<"Party"> | number
    tt?: IntFilter<"Party"> | number
    partyType?: StringFilter<"Party"> | string
    ttEnabled?: BoolFilter<"Party"> | boolean
    createdAt?: DateTimeFilter<"Party"> | Date | string
    updatedAt?: DateTimeFilter<"Party"> | Date | string
    city?: XOR<CityRelationFilter, CityWhereInput>
    item?: XOR<ItemNullableRelationFilter, ItemWhereInput> | null
    subItem?: XOR<SubItemNullableRelationFilter, SubItemWhereInput> | null
    bilties?: BiltyListRelationFilter
  }

  export type PartyOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrderInput | SortOrder
    subItemId?: SortOrderInput | SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    partyType?: SortOrder
    ttEnabled?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    city?: CityOrderByWithRelationInput
    item?: ItemOrderByWithRelationInput
    subItem?: SubItemOrderByWithRelationInput
    bilties?: BiltyOrderByRelationAggregateInput
  }

  export type PartyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PartyWhereInput | PartyWhereInput[]
    OR?: PartyWhereInput[]
    NOT?: PartyWhereInput | PartyWhereInput[]
    name?: StringFilter<"Party"> | string
    cityId?: IntFilter<"Party"> | number
    itemId?: IntNullableFilter<"Party"> | number | null
    subItemId?: IntNullableFilter<"Party"> | number | null
    rent?: IntFilter<"Party"> | number
    labor?: IntFilter<"Party"> | number
    biltyCharges?: IntFilter<"Party"> | number
    tt?: IntFilter<"Party"> | number
    partyType?: StringFilter<"Party"> | string
    ttEnabled?: BoolFilter<"Party"> | boolean
    createdAt?: DateTimeFilter<"Party"> | Date | string
    updatedAt?: DateTimeFilter<"Party"> | Date | string
    city?: XOR<CityRelationFilter, CityWhereInput>
    item?: XOR<ItemNullableRelationFilter, ItemWhereInput> | null
    subItem?: XOR<SubItemNullableRelationFilter, SubItemWhereInput> | null
    bilties?: BiltyListRelationFilter
  }, "id">

  export type PartyOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrderInput | SortOrder
    subItemId?: SortOrderInput | SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    partyType?: SortOrder
    ttEnabled?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PartyCountOrderByAggregateInput
    _avg?: PartyAvgOrderByAggregateInput
    _max?: PartyMaxOrderByAggregateInput
    _min?: PartyMinOrderByAggregateInput
    _sum?: PartySumOrderByAggregateInput
  }

  export type PartyScalarWhereWithAggregatesInput = {
    AND?: PartyScalarWhereWithAggregatesInput | PartyScalarWhereWithAggregatesInput[]
    OR?: PartyScalarWhereWithAggregatesInput[]
    NOT?: PartyScalarWhereWithAggregatesInput | PartyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Party"> | number
    name?: StringWithAggregatesFilter<"Party"> | string
    cityId?: IntWithAggregatesFilter<"Party"> | number
    itemId?: IntNullableWithAggregatesFilter<"Party"> | number | null
    subItemId?: IntNullableWithAggregatesFilter<"Party"> | number | null
    rent?: IntWithAggregatesFilter<"Party"> | number
    labor?: IntWithAggregatesFilter<"Party"> | number
    biltyCharges?: IntWithAggregatesFilter<"Party"> | number
    tt?: IntWithAggregatesFilter<"Party"> | number
    partyType?: StringWithAggregatesFilter<"Party"> | string
    ttEnabled?: BoolWithAggregatesFilter<"Party"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Party"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Party"> | Date | string
  }

  export type ItemWhereInput = {
    AND?: ItemWhereInput | ItemWhereInput[]
    OR?: ItemWhereInput[]
    NOT?: ItemWhereInput | ItemWhereInput[]
    id?: IntFilter<"Item"> | number
    name?: StringFilter<"Item"> | string
    chargeBy?: StringFilter<"Item"> | string
    isActive?: BoolFilter<"Item"> | boolean
    createdAt?: DateTimeFilter<"Item"> | Date | string
    updatedAt?: DateTimeFilter<"Item"> | Date | string
    generalRates?: GeneralRateListRelationFilter
    bilties?: BiltyListRelationFilter
    rateHistory?: RateHistoryListRelationFilter
    parties?: PartyListRelationFilter
    subItems?: SubItemListRelationFilter
  }

  export type ItemOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    chargeBy?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    generalRates?: GeneralRateOrderByRelationAggregateInput
    bilties?: BiltyOrderByRelationAggregateInput
    rateHistory?: RateHistoryOrderByRelationAggregateInput
    parties?: PartyOrderByRelationAggregateInput
    subItems?: SubItemOrderByRelationAggregateInput
  }

  export type ItemWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ItemWhereInput | ItemWhereInput[]
    OR?: ItemWhereInput[]
    NOT?: ItemWhereInput | ItemWhereInput[]
    name?: StringFilter<"Item"> | string
    chargeBy?: StringFilter<"Item"> | string
    isActive?: BoolFilter<"Item"> | boolean
    createdAt?: DateTimeFilter<"Item"> | Date | string
    updatedAt?: DateTimeFilter<"Item"> | Date | string
    generalRates?: GeneralRateListRelationFilter
    bilties?: BiltyListRelationFilter
    rateHistory?: RateHistoryListRelationFilter
    parties?: PartyListRelationFilter
    subItems?: SubItemListRelationFilter
  }, "id">

  export type ItemOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    chargeBy?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ItemCountOrderByAggregateInput
    _avg?: ItemAvgOrderByAggregateInput
    _max?: ItemMaxOrderByAggregateInput
    _min?: ItemMinOrderByAggregateInput
    _sum?: ItemSumOrderByAggregateInput
  }

  export type ItemScalarWhereWithAggregatesInput = {
    AND?: ItemScalarWhereWithAggregatesInput | ItemScalarWhereWithAggregatesInput[]
    OR?: ItemScalarWhereWithAggregatesInput[]
    NOT?: ItemScalarWhereWithAggregatesInput | ItemScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Item"> | number
    name?: StringWithAggregatesFilter<"Item"> | string
    chargeBy?: StringWithAggregatesFilter<"Item"> | string
    isActive?: BoolWithAggregatesFilter<"Item"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Item"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Item"> | Date | string
  }

  export type SubItemWhereInput = {
    AND?: SubItemWhereInput | SubItemWhereInput[]
    OR?: SubItemWhereInput[]
    NOT?: SubItemWhereInput | SubItemWhereInput[]
    id?: IntFilter<"SubItem"> | number
    name?: StringFilter<"SubItem"> | string
    itemId?: IntFilter<"SubItem"> | number
    isActive?: BoolFilter<"SubItem"> | boolean
    createdAt?: DateTimeFilter<"SubItem"> | Date | string
    item?: XOR<ItemRelationFilter, ItemWhereInput>
    parties?: PartyListRelationFilter
    generalRates?: GeneralRateListRelationFilter
  }

  export type SubItemOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    itemId?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    item?: ItemOrderByWithRelationInput
    parties?: PartyOrderByRelationAggregateInput
    generalRates?: GeneralRateOrderByRelationAggregateInput
  }

  export type SubItemWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: SubItemWhereInput | SubItemWhereInput[]
    OR?: SubItemWhereInput[]
    NOT?: SubItemWhereInput | SubItemWhereInput[]
    name?: StringFilter<"SubItem"> | string
    itemId?: IntFilter<"SubItem"> | number
    isActive?: BoolFilter<"SubItem"> | boolean
    createdAt?: DateTimeFilter<"SubItem"> | Date | string
    item?: XOR<ItemRelationFilter, ItemWhereInput>
    parties?: PartyListRelationFilter
    generalRates?: GeneralRateListRelationFilter
  }, "id">

  export type SubItemOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    itemId?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    _count?: SubItemCountOrderByAggregateInput
    _avg?: SubItemAvgOrderByAggregateInput
    _max?: SubItemMaxOrderByAggregateInput
    _min?: SubItemMinOrderByAggregateInput
    _sum?: SubItemSumOrderByAggregateInput
  }

  export type SubItemScalarWhereWithAggregatesInput = {
    AND?: SubItemScalarWhereWithAggregatesInput | SubItemScalarWhereWithAggregatesInput[]
    OR?: SubItemScalarWhereWithAggregatesInput[]
    NOT?: SubItemScalarWhereWithAggregatesInput | SubItemScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"SubItem"> | number
    name?: StringWithAggregatesFilter<"SubItem"> | string
    itemId?: IntWithAggregatesFilter<"SubItem"> | number
    isActive?: BoolWithAggregatesFilter<"SubItem"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"SubItem"> | Date | string
  }

  export type GeneralRateWhereInput = {
    AND?: GeneralRateWhereInput | GeneralRateWhereInput[]
    OR?: GeneralRateWhereInput[]
    NOT?: GeneralRateWhereInput | GeneralRateWhereInput[]
    id?: IntFilter<"GeneralRate"> | number
    cityId?: IntFilter<"GeneralRate"> | number
    itemId?: IntFilter<"GeneralRate"> | number
    rentRate?: IntFilter<"GeneralRate"> | number
    laborRate?: IntFilter<"GeneralRate"> | number
    biltyCharges?: IntFilter<"GeneralRate"> | number
    tt?: IntFilter<"GeneralRate"> | number
    subItemId?: IntNullableFilter<"GeneralRate"> | number | null
    city?: XOR<CityRelationFilter, CityWhereInput>
    item?: XOR<ItemRelationFilter, ItemWhereInput>
    subItem?: XOR<SubItemNullableRelationFilter, SubItemWhereInput> | null
  }

  export type GeneralRateOrderByWithRelationInput = {
    id?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    rentRate?: SortOrder
    laborRate?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    subItemId?: SortOrderInput | SortOrder
    city?: CityOrderByWithRelationInput
    item?: ItemOrderByWithRelationInput
    subItem?: SubItemOrderByWithRelationInput
  }

  export type GeneralRateWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: GeneralRateWhereInput | GeneralRateWhereInput[]
    OR?: GeneralRateWhereInput[]
    NOT?: GeneralRateWhereInput | GeneralRateWhereInput[]
    cityId?: IntFilter<"GeneralRate"> | number
    itemId?: IntFilter<"GeneralRate"> | number
    rentRate?: IntFilter<"GeneralRate"> | number
    laborRate?: IntFilter<"GeneralRate"> | number
    biltyCharges?: IntFilter<"GeneralRate"> | number
    tt?: IntFilter<"GeneralRate"> | number
    subItemId?: IntNullableFilter<"GeneralRate"> | number | null
    city?: XOR<CityRelationFilter, CityWhereInput>
    item?: XOR<ItemRelationFilter, ItemWhereInput>
    subItem?: XOR<SubItemNullableRelationFilter, SubItemWhereInput> | null
  }, "id">

  export type GeneralRateOrderByWithAggregationInput = {
    id?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    rentRate?: SortOrder
    laborRate?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    subItemId?: SortOrderInput | SortOrder
    _count?: GeneralRateCountOrderByAggregateInput
    _avg?: GeneralRateAvgOrderByAggregateInput
    _max?: GeneralRateMaxOrderByAggregateInput
    _min?: GeneralRateMinOrderByAggregateInput
    _sum?: GeneralRateSumOrderByAggregateInput
  }

  export type GeneralRateScalarWhereWithAggregatesInput = {
    AND?: GeneralRateScalarWhereWithAggregatesInput | GeneralRateScalarWhereWithAggregatesInput[]
    OR?: GeneralRateScalarWhereWithAggregatesInput[]
    NOT?: GeneralRateScalarWhereWithAggregatesInput | GeneralRateScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"GeneralRate"> | number
    cityId?: IntWithAggregatesFilter<"GeneralRate"> | number
    itemId?: IntWithAggregatesFilter<"GeneralRate"> | number
    rentRate?: IntWithAggregatesFilter<"GeneralRate"> | number
    laborRate?: IntWithAggregatesFilter<"GeneralRate"> | number
    biltyCharges?: IntWithAggregatesFilter<"GeneralRate"> | number
    tt?: IntWithAggregatesFilter<"GeneralRate"> | number
    subItemId?: IntNullableWithAggregatesFilter<"GeneralRate"> | number | null
  }

  export type RateHistoryWhereInput = {
    AND?: RateHistoryWhereInput | RateHistoryWhereInput[]
    OR?: RateHistoryWhereInput[]
    NOT?: RateHistoryWhereInput | RateHistoryWhereInput[]
    id?: IntFilter<"RateHistory"> | number
    itemId?: IntFilter<"RateHistory"> | number
    cityId?: IntFilter<"RateHistory"> | number
    partyId?: IntNullableFilter<"RateHistory"> | number | null
    oldRent?: IntFilter<"RateHistory"> | number
    newRent?: IntFilter<"RateHistory"> | number
    oldLabor?: IntFilter<"RateHistory"> | number
    newLabor?: IntFilter<"RateHistory"> | number
    changedBy?: StringFilter<"RateHistory"> | string
    createdAt?: DateTimeFilter<"RateHistory"> | Date | string
    item?: XOR<ItemRelationFilter, ItemWhereInput>
  }

  export type RateHistoryOrderByWithRelationInput = {
    id?: SortOrder
    itemId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrderInput | SortOrder
    oldRent?: SortOrder
    newRent?: SortOrder
    oldLabor?: SortOrder
    newLabor?: SortOrder
    changedBy?: SortOrder
    createdAt?: SortOrder
    item?: ItemOrderByWithRelationInput
  }

  export type RateHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: RateHistoryWhereInput | RateHistoryWhereInput[]
    OR?: RateHistoryWhereInput[]
    NOT?: RateHistoryWhereInput | RateHistoryWhereInput[]
    itemId?: IntFilter<"RateHistory"> | number
    cityId?: IntFilter<"RateHistory"> | number
    partyId?: IntNullableFilter<"RateHistory"> | number | null
    oldRent?: IntFilter<"RateHistory"> | number
    newRent?: IntFilter<"RateHistory"> | number
    oldLabor?: IntFilter<"RateHistory"> | number
    newLabor?: IntFilter<"RateHistory"> | number
    changedBy?: StringFilter<"RateHistory"> | string
    createdAt?: DateTimeFilter<"RateHistory"> | Date | string
    item?: XOR<ItemRelationFilter, ItemWhereInput>
  }, "id">

  export type RateHistoryOrderByWithAggregationInput = {
    id?: SortOrder
    itemId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrderInput | SortOrder
    oldRent?: SortOrder
    newRent?: SortOrder
    oldLabor?: SortOrder
    newLabor?: SortOrder
    changedBy?: SortOrder
    createdAt?: SortOrder
    _count?: RateHistoryCountOrderByAggregateInput
    _avg?: RateHistoryAvgOrderByAggregateInput
    _max?: RateHistoryMaxOrderByAggregateInput
    _min?: RateHistoryMinOrderByAggregateInput
    _sum?: RateHistorySumOrderByAggregateInput
  }

  export type RateHistoryScalarWhereWithAggregatesInput = {
    AND?: RateHistoryScalarWhereWithAggregatesInput | RateHistoryScalarWhereWithAggregatesInput[]
    OR?: RateHistoryScalarWhereWithAggregatesInput[]
    NOT?: RateHistoryScalarWhereWithAggregatesInput | RateHistoryScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"RateHistory"> | number
    itemId?: IntWithAggregatesFilter<"RateHistory"> | number
    cityId?: IntWithAggregatesFilter<"RateHistory"> | number
    partyId?: IntNullableWithAggregatesFilter<"RateHistory"> | number | null
    oldRent?: IntWithAggregatesFilter<"RateHistory"> | number
    newRent?: IntWithAggregatesFilter<"RateHistory"> | number
    oldLabor?: IntWithAggregatesFilter<"RateHistory"> | number
    newLabor?: IntWithAggregatesFilter<"RateHistory"> | number
    changedBy?: StringWithAggregatesFilter<"RateHistory"> | string
    createdAt?: DateTimeWithAggregatesFilter<"RateHistory"> | Date | string
  }

  export type VoucherWhereInput = {
    AND?: VoucherWhereInput | VoucherWhereInput[]
    OR?: VoucherWhereInput[]
    NOT?: VoucherWhereInput | VoucherWhereInput[]
    id?: IntFilter<"Voucher"> | number
    voucherDate?: DateTimeFilter<"Voucher"> | Date | string
    vehicleNumber?: StringFilter<"Voucher"> | string
    driverName?: StringNullableFilter<"Voucher"> | string | null
    cityId?: IntFilter<"Voucher"> | number
    status?: StringFilter<"Voucher"> | string
    isPaid?: BoolFilter<"Voucher"> | boolean
    totalRent?: IntFilter<"Voucher"> | number
    totalLabor?: IntFilter<"Voucher"> | number
    totalBiltyCharges?: IntFilter<"Voucher"> | number
    totalTt?: IntFilter<"Voucher"> | number
    totalAdvance?: IntFilter<"Voucher"> | number
    totalCommission?: IntFilter<"Voucher"> | number
    deliveryCharges?: IntFilter<"Voucher"> | number
    laborTip?: IntFilter<"Voucher"> | number
    vehicleRent?: IntFilter<"Voucher"> | number
    grandTotal?: IntFilter<"Voucher"> | number
    cancelReason?: StringNullableFilter<"Voucher"> | string | null
    dayClosedAt?: DateTimeNullableFilter<"Voucher"> | Date | string | null
    createdAt?: DateTimeFilter<"Voucher"> | Date | string
    city?: XOR<CityRelationFilter, CityWhereInput>
    bilties?: BiltyListRelationFilter
    cashRecovery?: XOR<CashRecoveryNullableRelationFilter, CashRecoveryWhereInput> | null
  }

  export type VoucherOrderByWithRelationInput = {
    id?: SortOrder
    voucherDate?: SortOrder
    vehicleNumber?: SortOrder
    driverName?: SortOrderInput | SortOrder
    cityId?: SortOrder
    status?: SortOrder
    isPaid?: SortOrder
    totalRent?: SortOrder
    totalLabor?: SortOrder
    totalBiltyCharges?: SortOrder
    totalTt?: SortOrder
    totalAdvance?: SortOrder
    totalCommission?: SortOrder
    deliveryCharges?: SortOrder
    laborTip?: SortOrder
    vehicleRent?: SortOrder
    grandTotal?: SortOrder
    cancelReason?: SortOrderInput | SortOrder
    dayClosedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    city?: CityOrderByWithRelationInput
    bilties?: BiltyOrderByRelationAggregateInput
    cashRecovery?: CashRecoveryOrderByWithRelationInput
  }

  export type VoucherWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: VoucherWhereInput | VoucherWhereInput[]
    OR?: VoucherWhereInput[]
    NOT?: VoucherWhereInput | VoucherWhereInput[]
    voucherDate?: DateTimeFilter<"Voucher"> | Date | string
    vehicleNumber?: StringFilter<"Voucher"> | string
    driverName?: StringNullableFilter<"Voucher"> | string | null
    cityId?: IntFilter<"Voucher"> | number
    status?: StringFilter<"Voucher"> | string
    isPaid?: BoolFilter<"Voucher"> | boolean
    totalRent?: IntFilter<"Voucher"> | number
    totalLabor?: IntFilter<"Voucher"> | number
    totalBiltyCharges?: IntFilter<"Voucher"> | number
    totalTt?: IntFilter<"Voucher"> | number
    totalAdvance?: IntFilter<"Voucher"> | number
    totalCommission?: IntFilter<"Voucher"> | number
    deliveryCharges?: IntFilter<"Voucher"> | number
    laborTip?: IntFilter<"Voucher"> | number
    vehicleRent?: IntFilter<"Voucher"> | number
    grandTotal?: IntFilter<"Voucher"> | number
    cancelReason?: StringNullableFilter<"Voucher"> | string | null
    dayClosedAt?: DateTimeNullableFilter<"Voucher"> | Date | string | null
    createdAt?: DateTimeFilter<"Voucher"> | Date | string
    city?: XOR<CityRelationFilter, CityWhereInput>
    bilties?: BiltyListRelationFilter
    cashRecovery?: XOR<CashRecoveryNullableRelationFilter, CashRecoveryWhereInput> | null
  }, "id">

  export type VoucherOrderByWithAggregationInput = {
    id?: SortOrder
    voucherDate?: SortOrder
    vehicleNumber?: SortOrder
    driverName?: SortOrderInput | SortOrder
    cityId?: SortOrder
    status?: SortOrder
    isPaid?: SortOrder
    totalRent?: SortOrder
    totalLabor?: SortOrder
    totalBiltyCharges?: SortOrder
    totalTt?: SortOrder
    totalAdvance?: SortOrder
    totalCommission?: SortOrder
    deliveryCharges?: SortOrder
    laborTip?: SortOrder
    vehicleRent?: SortOrder
    grandTotal?: SortOrder
    cancelReason?: SortOrderInput | SortOrder
    dayClosedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: VoucherCountOrderByAggregateInput
    _avg?: VoucherAvgOrderByAggregateInput
    _max?: VoucherMaxOrderByAggregateInput
    _min?: VoucherMinOrderByAggregateInput
    _sum?: VoucherSumOrderByAggregateInput
  }

  export type VoucherScalarWhereWithAggregatesInput = {
    AND?: VoucherScalarWhereWithAggregatesInput | VoucherScalarWhereWithAggregatesInput[]
    OR?: VoucherScalarWhereWithAggregatesInput[]
    NOT?: VoucherScalarWhereWithAggregatesInput | VoucherScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Voucher"> | number
    voucherDate?: DateTimeWithAggregatesFilter<"Voucher"> | Date | string
    vehicleNumber?: StringWithAggregatesFilter<"Voucher"> | string
    driverName?: StringNullableWithAggregatesFilter<"Voucher"> | string | null
    cityId?: IntWithAggregatesFilter<"Voucher"> | number
    status?: StringWithAggregatesFilter<"Voucher"> | string
    isPaid?: BoolWithAggregatesFilter<"Voucher"> | boolean
    totalRent?: IntWithAggregatesFilter<"Voucher"> | number
    totalLabor?: IntWithAggregatesFilter<"Voucher"> | number
    totalBiltyCharges?: IntWithAggregatesFilter<"Voucher"> | number
    totalTt?: IntWithAggregatesFilter<"Voucher"> | number
    totalAdvance?: IntWithAggregatesFilter<"Voucher"> | number
    totalCommission?: IntWithAggregatesFilter<"Voucher"> | number
    deliveryCharges?: IntWithAggregatesFilter<"Voucher"> | number
    laborTip?: IntWithAggregatesFilter<"Voucher"> | number
    vehicleRent?: IntWithAggregatesFilter<"Voucher"> | number
    grandTotal?: IntWithAggregatesFilter<"Voucher"> | number
    cancelReason?: StringNullableWithAggregatesFilter<"Voucher"> | string | null
    dayClosedAt?: DateTimeNullableWithAggregatesFilter<"Voucher"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Voucher"> | Date | string
  }

  export type BiltyWhereInput = {
    AND?: BiltyWhereInput | BiltyWhereInput[]
    OR?: BiltyWhereInput[]
    NOT?: BiltyWhereInput | BiltyWhereInput[]
    id?: IntFilter<"Bilty"> | number
    biltyNumber?: StringFilter<"Bilty"> | string
    biltyDate?: DateTimeFilter<"Bilty"> | Date | string
    voucherId?: IntNullableFilter<"Bilty"> | number | null
    cityId?: IntFilter<"Bilty"> | number
    partyId?: IntFilter<"Bilty"> | number
    itemId?: IntFilter<"Bilty"> | number
    subCity?: StringNullableFilter<"Bilty"> | string | null
    senderName?: StringNullableFilter<"Bilty"> | string | null
    quantity?: IntFilter<"Bilty"> | number
    weightQty?: IntFilter<"Bilty"> | number
    rent?: IntFilter<"Bilty"> | number
    labor?: IntFilter<"Bilty"> | number
    biltyCharges?: IntFilter<"Bilty"> | number
    tt?: IntFilter<"Bilty"> | number
    advance?: IntFilter<"Bilty"> | number
    commission?: IntFilter<"Bilty"> | number
    isFree?: BoolFilter<"Bilty"> | boolean
    isPaid?: BoolFilter<"Bilty"> | boolean
    status?: StringFilter<"Bilty"> | string
    cancelReason?: StringNullableFilter<"Bilty"> | string | null
    createdAt?: DateTimeFilter<"Bilty"> | Date | string
    voucher?: XOR<VoucherNullableRelationFilter, VoucherWhereInput> | null
    city?: XOR<CityRelationFilter, CityWhereInput>
    party?: XOR<PartyRelationFilter, PartyWhereInput>
    item?: XOR<ItemRelationFilter, ItemWhereInput>
  }

  export type BiltyOrderByWithRelationInput = {
    id?: SortOrder
    biltyNumber?: SortOrder
    biltyDate?: SortOrder
    voucherId?: SortOrderInput | SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    itemId?: SortOrder
    subCity?: SortOrderInput | SortOrder
    senderName?: SortOrderInput | SortOrder
    quantity?: SortOrder
    weightQty?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    advance?: SortOrder
    commission?: SortOrder
    isFree?: SortOrder
    isPaid?: SortOrder
    status?: SortOrder
    cancelReason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    voucher?: VoucherOrderByWithRelationInput
    city?: CityOrderByWithRelationInput
    party?: PartyOrderByWithRelationInput
    item?: ItemOrderByWithRelationInput
  }

  export type BiltyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: BiltyWhereInput | BiltyWhereInput[]
    OR?: BiltyWhereInput[]
    NOT?: BiltyWhereInput | BiltyWhereInput[]
    biltyNumber?: StringFilter<"Bilty"> | string
    biltyDate?: DateTimeFilter<"Bilty"> | Date | string
    voucherId?: IntNullableFilter<"Bilty"> | number | null
    cityId?: IntFilter<"Bilty"> | number
    partyId?: IntFilter<"Bilty"> | number
    itemId?: IntFilter<"Bilty"> | number
    subCity?: StringNullableFilter<"Bilty"> | string | null
    senderName?: StringNullableFilter<"Bilty"> | string | null
    quantity?: IntFilter<"Bilty"> | number
    weightQty?: IntFilter<"Bilty"> | number
    rent?: IntFilter<"Bilty"> | number
    labor?: IntFilter<"Bilty"> | number
    biltyCharges?: IntFilter<"Bilty"> | number
    tt?: IntFilter<"Bilty"> | number
    advance?: IntFilter<"Bilty"> | number
    commission?: IntFilter<"Bilty"> | number
    isFree?: BoolFilter<"Bilty"> | boolean
    isPaid?: BoolFilter<"Bilty"> | boolean
    status?: StringFilter<"Bilty"> | string
    cancelReason?: StringNullableFilter<"Bilty"> | string | null
    createdAt?: DateTimeFilter<"Bilty"> | Date | string
    voucher?: XOR<VoucherNullableRelationFilter, VoucherWhereInput> | null
    city?: XOR<CityRelationFilter, CityWhereInput>
    party?: XOR<PartyRelationFilter, PartyWhereInput>
    item?: XOR<ItemRelationFilter, ItemWhereInput>
  }, "id">

  export type BiltyOrderByWithAggregationInput = {
    id?: SortOrder
    biltyNumber?: SortOrder
    biltyDate?: SortOrder
    voucherId?: SortOrderInput | SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    itemId?: SortOrder
    subCity?: SortOrderInput | SortOrder
    senderName?: SortOrderInput | SortOrder
    quantity?: SortOrder
    weightQty?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    advance?: SortOrder
    commission?: SortOrder
    isFree?: SortOrder
    isPaid?: SortOrder
    status?: SortOrder
    cancelReason?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: BiltyCountOrderByAggregateInput
    _avg?: BiltyAvgOrderByAggregateInput
    _max?: BiltyMaxOrderByAggregateInput
    _min?: BiltyMinOrderByAggregateInput
    _sum?: BiltySumOrderByAggregateInput
  }

  export type BiltyScalarWhereWithAggregatesInput = {
    AND?: BiltyScalarWhereWithAggregatesInput | BiltyScalarWhereWithAggregatesInput[]
    OR?: BiltyScalarWhereWithAggregatesInput[]
    NOT?: BiltyScalarWhereWithAggregatesInput | BiltyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Bilty"> | number
    biltyNumber?: StringWithAggregatesFilter<"Bilty"> | string
    biltyDate?: DateTimeWithAggregatesFilter<"Bilty"> | Date | string
    voucherId?: IntNullableWithAggregatesFilter<"Bilty"> | number | null
    cityId?: IntWithAggregatesFilter<"Bilty"> | number
    partyId?: IntWithAggregatesFilter<"Bilty"> | number
    itemId?: IntWithAggregatesFilter<"Bilty"> | number
    subCity?: StringNullableWithAggregatesFilter<"Bilty"> | string | null
    senderName?: StringNullableWithAggregatesFilter<"Bilty"> | string | null
    quantity?: IntWithAggregatesFilter<"Bilty"> | number
    weightQty?: IntWithAggregatesFilter<"Bilty"> | number
    rent?: IntWithAggregatesFilter<"Bilty"> | number
    labor?: IntWithAggregatesFilter<"Bilty"> | number
    biltyCharges?: IntWithAggregatesFilter<"Bilty"> | number
    tt?: IntWithAggregatesFilter<"Bilty"> | number
    advance?: IntWithAggregatesFilter<"Bilty"> | number
    commission?: IntWithAggregatesFilter<"Bilty"> | number
    isFree?: BoolWithAggregatesFilter<"Bilty"> | boolean
    isPaid?: BoolWithAggregatesFilter<"Bilty"> | boolean
    status?: StringWithAggregatesFilter<"Bilty"> | string
    cancelReason?: StringNullableWithAggregatesFilter<"Bilty"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Bilty"> | Date | string
  }

  export type CashRecoveryWhereInput = {
    AND?: CashRecoveryWhereInput | CashRecoveryWhereInput[]
    OR?: CashRecoveryWhereInput[]
    NOT?: CashRecoveryWhereInput | CashRecoveryWhereInput[]
    id?: IntFilter<"CashRecovery"> | number
    voucherId?: IntFilter<"CashRecovery"> | number
    expectedAmount?: IntFilter<"CashRecovery"> | number
    receivedAmount?: IntFilter<"CashRecovery"> | number
    remaining?: IntFilter<"CashRecovery"> | number
    status?: StringFilter<"CashRecovery"> | string
    updatedAt?: DateTimeFilter<"CashRecovery"> | Date | string
    voucher?: XOR<VoucherRelationFilter, VoucherWhereInput>
    payments?: CashPaymentListRelationFilter
  }

  export type CashRecoveryOrderByWithRelationInput = {
    id?: SortOrder
    voucherId?: SortOrder
    expectedAmount?: SortOrder
    receivedAmount?: SortOrder
    remaining?: SortOrder
    status?: SortOrder
    updatedAt?: SortOrder
    voucher?: VoucherOrderByWithRelationInput
    payments?: CashPaymentOrderByRelationAggregateInput
  }

  export type CashRecoveryWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    voucherId?: number
    AND?: CashRecoveryWhereInput | CashRecoveryWhereInput[]
    OR?: CashRecoveryWhereInput[]
    NOT?: CashRecoveryWhereInput | CashRecoveryWhereInput[]
    expectedAmount?: IntFilter<"CashRecovery"> | number
    receivedAmount?: IntFilter<"CashRecovery"> | number
    remaining?: IntFilter<"CashRecovery"> | number
    status?: StringFilter<"CashRecovery"> | string
    updatedAt?: DateTimeFilter<"CashRecovery"> | Date | string
    voucher?: XOR<VoucherRelationFilter, VoucherWhereInput>
    payments?: CashPaymentListRelationFilter
  }, "id" | "voucherId">

  export type CashRecoveryOrderByWithAggregationInput = {
    id?: SortOrder
    voucherId?: SortOrder
    expectedAmount?: SortOrder
    receivedAmount?: SortOrder
    remaining?: SortOrder
    status?: SortOrder
    updatedAt?: SortOrder
    _count?: CashRecoveryCountOrderByAggregateInput
    _avg?: CashRecoveryAvgOrderByAggregateInput
    _max?: CashRecoveryMaxOrderByAggregateInput
    _min?: CashRecoveryMinOrderByAggregateInput
    _sum?: CashRecoverySumOrderByAggregateInput
  }

  export type CashRecoveryScalarWhereWithAggregatesInput = {
    AND?: CashRecoveryScalarWhereWithAggregatesInput | CashRecoveryScalarWhereWithAggregatesInput[]
    OR?: CashRecoveryScalarWhereWithAggregatesInput[]
    NOT?: CashRecoveryScalarWhereWithAggregatesInput | CashRecoveryScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"CashRecovery"> | number
    voucherId?: IntWithAggregatesFilter<"CashRecovery"> | number
    expectedAmount?: IntWithAggregatesFilter<"CashRecovery"> | number
    receivedAmount?: IntWithAggregatesFilter<"CashRecovery"> | number
    remaining?: IntWithAggregatesFilter<"CashRecovery"> | number
    status?: StringWithAggregatesFilter<"CashRecovery"> | string
    updatedAt?: DateTimeWithAggregatesFilter<"CashRecovery"> | Date | string
  }

  export type CashPaymentWhereInput = {
    AND?: CashPaymentWhereInput | CashPaymentWhereInput[]
    OR?: CashPaymentWhereInput[]
    NOT?: CashPaymentWhereInput | CashPaymentWhereInput[]
    id?: IntFilter<"CashPayment"> | number
    recoveryId?: IntFilter<"CashPayment"> | number
    amount?: IntFilter<"CashPayment"> | number
    paymentDate?: DateTimeFilter<"CashPayment"> | Date | string
    paymentMethod?: StringNullableFilter<"CashPayment"> | string | null
    remarks?: StringNullableFilter<"CashPayment"> | string | null
    recovery?: XOR<CashRecoveryRelationFilter, CashRecoveryWhereInput>
  }

  export type CashPaymentOrderByWithRelationInput = {
    id?: SortOrder
    recoveryId?: SortOrder
    amount?: SortOrder
    paymentDate?: SortOrder
    paymentMethod?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    recovery?: CashRecoveryOrderByWithRelationInput
  }

  export type CashPaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: CashPaymentWhereInput | CashPaymentWhereInput[]
    OR?: CashPaymentWhereInput[]
    NOT?: CashPaymentWhereInput | CashPaymentWhereInput[]
    recoveryId?: IntFilter<"CashPayment"> | number
    amount?: IntFilter<"CashPayment"> | number
    paymentDate?: DateTimeFilter<"CashPayment"> | Date | string
    paymentMethod?: StringNullableFilter<"CashPayment"> | string | null
    remarks?: StringNullableFilter<"CashPayment"> | string | null
    recovery?: XOR<CashRecoveryRelationFilter, CashRecoveryWhereInput>
  }, "id">

  export type CashPaymentOrderByWithAggregationInput = {
    id?: SortOrder
    recoveryId?: SortOrder
    amount?: SortOrder
    paymentDate?: SortOrder
    paymentMethod?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    _count?: CashPaymentCountOrderByAggregateInput
    _avg?: CashPaymentAvgOrderByAggregateInput
    _max?: CashPaymentMaxOrderByAggregateInput
    _min?: CashPaymentMinOrderByAggregateInput
    _sum?: CashPaymentSumOrderByAggregateInput
  }

  export type CashPaymentScalarWhereWithAggregatesInput = {
    AND?: CashPaymentScalarWhereWithAggregatesInput | CashPaymentScalarWhereWithAggregatesInput[]
    OR?: CashPaymentScalarWhereWithAggregatesInput[]
    NOT?: CashPaymentScalarWhereWithAggregatesInput | CashPaymentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"CashPayment"> | number
    recoveryId?: IntWithAggregatesFilter<"CashPayment"> | number
    amount?: IntWithAggregatesFilter<"CashPayment"> | number
    paymentDate?: DateTimeWithAggregatesFilter<"CashPayment"> | Date | string
    paymentMethod?: StringNullableWithAggregatesFilter<"CashPayment"> | string | null
    remarks?: StringNullableWithAggregatesFilter<"CashPayment"> | string | null
  }

  export type BackupLogWhereInput = {
    AND?: BackupLogWhereInput | BackupLogWhereInput[]
    OR?: BackupLogWhereInput[]
    NOT?: BackupLogWhereInput | BackupLogWhereInput[]
    id?: IntFilter<"BackupLog"> | number
    backupPath?: StringFilter<"BackupLog"> | string
    takenAt?: DateTimeFilter<"BackupLog"> | Date | string
    sizeMb?: DecimalFilter<"BackupLog"> | Decimal | DecimalJsLike | number | string
  }

  export type BackupLogOrderByWithRelationInput = {
    id?: SortOrder
    backupPath?: SortOrder
    takenAt?: SortOrder
    sizeMb?: SortOrder
  }

  export type BackupLogWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: BackupLogWhereInput | BackupLogWhereInput[]
    OR?: BackupLogWhereInput[]
    NOT?: BackupLogWhereInput | BackupLogWhereInput[]
    backupPath?: StringFilter<"BackupLog"> | string
    takenAt?: DateTimeFilter<"BackupLog"> | Date | string
    sizeMb?: DecimalFilter<"BackupLog"> | Decimal | DecimalJsLike | number | string
  }, "id">

  export type BackupLogOrderByWithAggregationInput = {
    id?: SortOrder
    backupPath?: SortOrder
    takenAt?: SortOrder
    sizeMb?: SortOrder
    _count?: BackupLogCountOrderByAggregateInput
    _avg?: BackupLogAvgOrderByAggregateInput
    _max?: BackupLogMaxOrderByAggregateInput
    _min?: BackupLogMinOrderByAggregateInput
    _sum?: BackupLogSumOrderByAggregateInput
  }

  export type BackupLogScalarWhereWithAggregatesInput = {
    AND?: BackupLogScalarWhereWithAggregatesInput | BackupLogScalarWhereWithAggregatesInput[]
    OR?: BackupLogScalarWhereWithAggregatesInput[]
    NOT?: BackupLogScalarWhereWithAggregatesInput | BackupLogScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"BackupLog"> | number
    backupPath?: StringWithAggregatesFilter<"BackupLog"> | string
    takenAt?: DateTimeWithAggregatesFilter<"BackupLog"> | Date | string
    sizeMb?: DecimalWithAggregatesFilter<"BackupLog"> | Decimal | DecimalJsLike | number | string
  }

  export type AuditLogWhereInput = {
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    id?: IntFilter<"AuditLog"> | number
    action?: StringFilter<"AuditLog"> | string
    entity?: StringFilter<"AuditLog"> | string
    entityId?: IntNullableFilter<"AuditLog"> | number | null
    details?: StringNullableFilter<"AuditLog"> | string | null
    performedBy?: StringFilter<"AuditLog"> | string
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }

  export type AuditLogOrderByWithRelationInput = {
    id?: SortOrder
    action?: SortOrder
    entity?: SortOrder
    entityId?: SortOrderInput | SortOrder
    details?: SortOrderInput | SortOrder
    performedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    action?: StringFilter<"AuditLog"> | string
    entity?: StringFilter<"AuditLog"> | string
    entityId?: IntNullableFilter<"AuditLog"> | number | null
    details?: StringNullableFilter<"AuditLog"> | string | null
    performedBy?: StringFilter<"AuditLog"> | string
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }, "id">

  export type AuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    action?: SortOrder
    entity?: SortOrder
    entityId?: SortOrderInput | SortOrder
    details?: SortOrderInput | SortOrder
    performedBy?: SortOrder
    createdAt?: SortOrder
    _count?: AuditLogCountOrderByAggregateInput
    _avg?: AuditLogAvgOrderByAggregateInput
    _max?: AuditLogMaxOrderByAggregateInput
    _min?: AuditLogMinOrderByAggregateInput
    _sum?: AuditLogSumOrderByAggregateInput
  }

  export type AuditLogScalarWhereWithAggregatesInput = {
    AND?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    OR?: AuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"AuditLog"> | number
    action?: StringWithAggregatesFilter<"AuditLog"> | string
    entity?: StringWithAggregatesFilter<"AuditLog"> | string
    entityId?: IntNullableWithAggregatesFilter<"AuditLog"> | number | null
    details?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    performedBy?: StringWithAggregatesFilter<"AuditLog"> | string
    createdAt?: DateTimeWithAggregatesFilter<"AuditLog"> | Date | string
  }

  export type ExpenseWhereInput = {
    AND?: ExpenseWhereInput | ExpenseWhereInput[]
    OR?: ExpenseWhereInput[]
    NOT?: ExpenseWhereInput | ExpenseWhereInput[]
    id?: IntFilter<"Expense"> | number
    description?: StringFilter<"Expense"> | string
    amount?: IntFilter<"Expense"> | number
    icon?: StringFilter<"Expense"> | string
    category?: StringFilter<"Expense"> | string
    expenseDate?: DateTimeFilter<"Expense"> | Date | string
    createdAt?: DateTimeFilter<"Expense"> | Date | string
  }

  export type ExpenseOrderByWithRelationInput = {
    id?: SortOrder
    description?: SortOrder
    amount?: SortOrder
    icon?: SortOrder
    category?: SortOrder
    expenseDate?: SortOrder
    createdAt?: SortOrder
  }

  export type ExpenseWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ExpenseWhereInput | ExpenseWhereInput[]
    OR?: ExpenseWhereInput[]
    NOT?: ExpenseWhereInput | ExpenseWhereInput[]
    description?: StringFilter<"Expense"> | string
    amount?: IntFilter<"Expense"> | number
    icon?: StringFilter<"Expense"> | string
    category?: StringFilter<"Expense"> | string
    expenseDate?: DateTimeFilter<"Expense"> | Date | string
    createdAt?: DateTimeFilter<"Expense"> | Date | string
  }, "id">

  export type ExpenseOrderByWithAggregationInput = {
    id?: SortOrder
    description?: SortOrder
    amount?: SortOrder
    icon?: SortOrder
    category?: SortOrder
    expenseDate?: SortOrder
    createdAt?: SortOrder
    _count?: ExpenseCountOrderByAggregateInput
    _avg?: ExpenseAvgOrderByAggregateInput
    _max?: ExpenseMaxOrderByAggregateInput
    _min?: ExpenseMinOrderByAggregateInput
    _sum?: ExpenseSumOrderByAggregateInput
  }

  export type ExpenseScalarWhereWithAggregatesInput = {
    AND?: ExpenseScalarWhereWithAggregatesInput | ExpenseScalarWhereWithAggregatesInput[]
    OR?: ExpenseScalarWhereWithAggregatesInput[]
    NOT?: ExpenseScalarWhereWithAggregatesInput | ExpenseScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Expense"> | number
    description?: StringWithAggregatesFilter<"Expense"> | string
    amount?: IntWithAggregatesFilter<"Expense"> | number
    icon?: StringWithAggregatesFilter<"Expense"> | string
    category?: StringWithAggregatesFilter<"Expense"> | string
    expenseDate?: DateTimeWithAggregatesFilter<"Expense"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Expense"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    username: string
    passwordHash: string
    role?: string
    createdAt?: Date | string
  }

  export type UserUncheckedCreateInput = {
    id?: string
    username: string
    passwordHash: string
    role?: string
    createdAt?: Date | string
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyInput = {
    id?: string
    username: string
    passwordHash: string
    role?: string
    createdAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CityCreateInput = {
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateCreateNestedManyWithoutCityInput
    vouchers?: VoucherCreateNestedManyWithoutCityInput
    bilties?: BiltyCreateNestedManyWithoutCityInput
    parties?: PartyCreateNestedManyWithoutCityInput
  }

  export type CityUncheckedCreateInput = {
    id?: number
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutCityInput
    vouchers?: VoucherUncheckedCreateNestedManyWithoutCityInput
    bilties?: BiltyUncheckedCreateNestedManyWithoutCityInput
    parties?: PartyUncheckedCreateNestedManyWithoutCityInput
  }

  export type CityUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUpdateManyWithoutCityNestedInput
    vouchers?: VoucherUpdateManyWithoutCityNestedInput
    bilties?: BiltyUpdateManyWithoutCityNestedInput
    parties?: PartyUpdateManyWithoutCityNestedInput
  }

  export type CityUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUncheckedUpdateManyWithoutCityNestedInput
    vouchers?: VoucherUncheckedUpdateManyWithoutCityNestedInput
    bilties?: BiltyUncheckedUpdateManyWithoutCityNestedInput
    parties?: PartyUncheckedUpdateManyWithoutCityNestedInput
  }

  export type CityCreateManyInput = {
    id?: number
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CityUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CityUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartyCreateInput = {
    name: string
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    city: CityCreateNestedOneWithoutPartiesInput
    item?: ItemCreateNestedOneWithoutPartiesInput
    subItem?: SubItemCreateNestedOneWithoutPartiesInput
    bilties?: BiltyCreateNestedManyWithoutPartyInput
  }

  export type PartyUncheckedCreateInput = {
    id?: number
    name: string
    cityId: number
    itemId?: number | null
    subItemId?: number | null
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    bilties?: BiltyUncheckedCreateNestedManyWithoutPartyInput
  }

  export type PartyUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    city?: CityUpdateOneRequiredWithoutPartiesNestedInput
    item?: ItemUpdateOneWithoutPartiesNestedInput
    subItem?: SubItemUpdateOneWithoutPartiesNestedInput
    bilties?: BiltyUpdateManyWithoutPartyNestedInput
  }

  export type PartyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: NullableIntFieldUpdateOperationsInput | number | null
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bilties?: BiltyUncheckedUpdateManyWithoutPartyNestedInput
  }

  export type PartyCreateManyInput = {
    id?: number
    name: string
    cityId: number
    itemId?: number | null
    subItemId?: number | null
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PartyUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: NullableIntFieldUpdateOperationsInput | number | null
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemCreateInput = {
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateCreateNestedManyWithoutItemInput
    bilties?: BiltyCreateNestedManyWithoutItemInput
    rateHistory?: RateHistoryCreateNestedManyWithoutItemInput
    parties?: PartyCreateNestedManyWithoutItemInput
    subItems?: SubItemCreateNestedManyWithoutItemInput
  }

  export type ItemUncheckedCreateInput = {
    id?: number
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutItemInput
    bilties?: BiltyUncheckedCreateNestedManyWithoutItemInput
    rateHistory?: RateHistoryUncheckedCreateNestedManyWithoutItemInput
    parties?: PartyUncheckedCreateNestedManyWithoutItemInput
    subItems?: SubItemUncheckedCreateNestedManyWithoutItemInput
  }

  export type ItemUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUpdateManyWithoutItemNestedInput
    bilties?: BiltyUpdateManyWithoutItemNestedInput
    rateHistory?: RateHistoryUpdateManyWithoutItemNestedInput
    parties?: PartyUpdateManyWithoutItemNestedInput
    subItems?: SubItemUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUncheckedUpdateManyWithoutItemNestedInput
    bilties?: BiltyUncheckedUpdateManyWithoutItemNestedInput
    rateHistory?: RateHistoryUncheckedUpdateManyWithoutItemNestedInput
    parties?: PartyUncheckedUpdateManyWithoutItemNestedInput
    subItems?: SubItemUncheckedUpdateManyWithoutItemNestedInput
  }

  export type ItemCreateManyInput = {
    id?: number
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ItemUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubItemCreateInput = {
    name: string
    isActive?: boolean
    createdAt?: Date | string
    item: ItemCreateNestedOneWithoutSubItemsInput
    parties?: PartyCreateNestedManyWithoutSubItemInput
    generalRates?: GeneralRateCreateNestedManyWithoutSubItemInput
  }

  export type SubItemUncheckedCreateInput = {
    id?: number
    name: string
    itemId: number
    isActive?: boolean
    createdAt?: Date | string
    parties?: PartyUncheckedCreateNestedManyWithoutSubItemInput
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutSubItemInput
  }

  export type SubItemUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    item?: ItemUpdateOneRequiredWithoutSubItemsNestedInput
    parties?: PartyUpdateManyWithoutSubItemNestedInput
    generalRates?: GeneralRateUpdateManyWithoutSubItemNestedInput
  }

  export type SubItemUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    itemId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parties?: PartyUncheckedUpdateManyWithoutSubItemNestedInput
    generalRates?: GeneralRateUncheckedUpdateManyWithoutSubItemNestedInput
  }

  export type SubItemCreateManyInput = {
    id?: number
    name: string
    itemId: number
    isActive?: boolean
    createdAt?: Date | string
  }

  export type SubItemUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubItemUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    itemId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralRateCreateInput = {
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
    city: CityCreateNestedOneWithoutGeneralRatesInput
    item: ItemCreateNestedOneWithoutGeneralRatesInput
    subItem?: SubItemCreateNestedOneWithoutGeneralRatesInput
  }

  export type GeneralRateUncheckedCreateInput = {
    id?: number
    cityId: number
    itemId: number
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
    subItemId?: number | null
  }

  export type GeneralRateUpdateInput = {
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    city?: CityUpdateOneRequiredWithoutGeneralRatesNestedInput
    item?: ItemUpdateOneRequiredWithoutGeneralRatesNestedInput
    subItem?: SubItemUpdateOneWithoutGeneralRatesNestedInput
  }

  export type GeneralRateUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type GeneralRateCreateManyInput = {
    id?: number
    cityId: number
    itemId: number
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
    subItemId?: number | null
  }

  export type GeneralRateUpdateManyMutationInput = {
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
  }

  export type GeneralRateUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type RateHistoryCreateInput = {
    cityId: number
    partyId?: number | null
    oldRent?: number
    newRent?: number
    oldLabor?: number
    newLabor?: number
    changedBy: string
    createdAt?: Date | string
    item: ItemCreateNestedOneWithoutRateHistoryInput
  }

  export type RateHistoryUncheckedCreateInput = {
    id?: number
    itemId: number
    cityId: number
    partyId?: number | null
    oldRent?: number
    newRent?: number
    oldLabor?: number
    newLabor?: number
    changedBy: string
    createdAt?: Date | string
  }

  export type RateHistoryUpdateInput = {
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: NullableIntFieldUpdateOperationsInput | number | null
    oldRent?: IntFieldUpdateOperationsInput | number
    newRent?: IntFieldUpdateOperationsInput | number
    oldLabor?: IntFieldUpdateOperationsInput | number
    newLabor?: IntFieldUpdateOperationsInput | number
    changedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    item?: ItemUpdateOneRequiredWithoutRateHistoryNestedInput
  }

  export type RateHistoryUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: NullableIntFieldUpdateOperationsInput | number | null
    oldRent?: IntFieldUpdateOperationsInput | number
    newRent?: IntFieldUpdateOperationsInput | number
    oldLabor?: IntFieldUpdateOperationsInput | number
    newLabor?: IntFieldUpdateOperationsInput | number
    changedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateHistoryCreateManyInput = {
    id?: number
    itemId: number
    cityId: number
    partyId?: number | null
    oldRent?: number
    newRent?: number
    oldLabor?: number
    newLabor?: number
    changedBy: string
    createdAt?: Date | string
  }

  export type RateHistoryUpdateManyMutationInput = {
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: NullableIntFieldUpdateOperationsInput | number | null
    oldRent?: IntFieldUpdateOperationsInput | number
    newRent?: IntFieldUpdateOperationsInput | number
    oldLabor?: IntFieldUpdateOperationsInput | number
    newLabor?: IntFieldUpdateOperationsInput | number
    changedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateHistoryUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: NullableIntFieldUpdateOperationsInput | number | null
    oldRent?: IntFieldUpdateOperationsInput | number
    newRent?: IntFieldUpdateOperationsInput | number
    oldLabor?: IntFieldUpdateOperationsInput | number
    newLabor?: IntFieldUpdateOperationsInput | number
    changedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoucherCreateInput = {
    voucherDate?: Date | string
    vehicleNumber: string
    driverName?: string | null
    status?: string
    isPaid?: boolean
    totalRent?: number
    totalLabor?: number
    totalBiltyCharges?: number
    totalTt?: number
    totalAdvance?: number
    totalCommission?: number
    deliveryCharges?: number
    laborTip?: number
    vehicleRent?: number
    grandTotal?: number
    cancelReason?: string | null
    dayClosedAt?: Date | string | null
    createdAt?: Date | string
    city: CityCreateNestedOneWithoutVouchersInput
    bilties?: BiltyCreateNestedManyWithoutVoucherInput
    cashRecovery?: CashRecoveryCreateNestedOneWithoutVoucherInput
  }

  export type VoucherUncheckedCreateInput = {
    id?: number
    voucherDate?: Date | string
    vehicleNumber: string
    driverName?: string | null
    cityId: number
    status?: string
    isPaid?: boolean
    totalRent?: number
    totalLabor?: number
    totalBiltyCharges?: number
    totalTt?: number
    totalAdvance?: number
    totalCommission?: number
    deliveryCharges?: number
    laborTip?: number
    vehicleRent?: number
    grandTotal?: number
    cancelReason?: string | null
    dayClosedAt?: Date | string | null
    createdAt?: Date | string
    bilties?: BiltyUncheckedCreateNestedManyWithoutVoucherInput
    cashRecovery?: CashRecoveryUncheckedCreateNestedOneWithoutVoucherInput
  }

  export type VoucherUpdateInput = {
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    city?: CityUpdateOneRequiredWithoutVouchersNestedInput
    bilties?: BiltyUpdateManyWithoutVoucherNestedInput
    cashRecovery?: CashRecoveryUpdateOneWithoutVoucherNestedInput
  }

  export type VoucherUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    cityId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bilties?: BiltyUncheckedUpdateManyWithoutVoucherNestedInput
    cashRecovery?: CashRecoveryUncheckedUpdateOneWithoutVoucherNestedInput
  }

  export type VoucherCreateManyInput = {
    id?: number
    voucherDate?: Date | string
    vehicleNumber: string
    driverName?: string | null
    cityId: number
    status?: string
    isPaid?: boolean
    totalRent?: number
    totalLabor?: number
    totalBiltyCharges?: number
    totalTt?: number
    totalAdvance?: number
    totalCommission?: number
    deliveryCharges?: number
    laborTip?: number
    vehicleRent?: number
    grandTotal?: number
    cancelReason?: string | null
    dayClosedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type VoucherUpdateManyMutationInput = {
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoucherUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    cityId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BiltyCreateInput = {
    biltyNumber: string
    biltyDate?: Date | string
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
    voucher?: VoucherCreateNestedOneWithoutBiltiesInput
    city: CityCreateNestedOneWithoutBiltiesInput
    party: PartyCreateNestedOneWithoutBiltiesInput
    item: ItemCreateNestedOneWithoutBiltiesInput
  }

  export type BiltyUncheckedCreateInput = {
    id?: number
    biltyNumber: string
    biltyDate?: Date | string
    voucherId?: number | null
    cityId: number
    partyId: number
    itemId: number
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
  }

  export type BiltyUpdateInput = {
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    voucher?: VoucherUpdateOneWithoutBiltiesNestedInput
    city?: CityUpdateOneRequiredWithoutBiltiesNestedInput
    party?: PartyUpdateOneRequiredWithoutBiltiesNestedInput
    item?: ItemUpdateOneRequiredWithoutBiltiesNestedInput
  }

  export type BiltyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    voucherId?: NullableIntFieldUpdateOperationsInput | number | null
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BiltyCreateManyInput = {
    id?: number
    biltyNumber: string
    biltyDate?: Date | string
    voucherId?: number | null
    cityId: number
    partyId: number
    itemId: number
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
  }

  export type BiltyUpdateManyMutationInput = {
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BiltyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    voucherId?: NullableIntFieldUpdateOperationsInput | number | null
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CashRecoveryCreateInput = {
    expectedAmount?: number
    receivedAmount?: number
    remaining?: number
    status?: string
    updatedAt?: Date | string
    voucher: VoucherCreateNestedOneWithoutCashRecoveryInput
    payments?: CashPaymentCreateNestedManyWithoutRecoveryInput
  }

  export type CashRecoveryUncheckedCreateInput = {
    id?: number
    voucherId: number
    expectedAmount?: number
    receivedAmount?: number
    remaining?: number
    status?: string
    updatedAt?: Date | string
    payments?: CashPaymentUncheckedCreateNestedManyWithoutRecoveryInput
  }

  export type CashRecoveryUpdateInput = {
    expectedAmount?: IntFieldUpdateOperationsInput | number
    receivedAmount?: IntFieldUpdateOperationsInput | number
    remaining?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    voucher?: VoucherUpdateOneRequiredWithoutCashRecoveryNestedInput
    payments?: CashPaymentUpdateManyWithoutRecoveryNestedInput
  }

  export type CashRecoveryUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    voucherId?: IntFieldUpdateOperationsInput | number
    expectedAmount?: IntFieldUpdateOperationsInput | number
    receivedAmount?: IntFieldUpdateOperationsInput | number
    remaining?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: CashPaymentUncheckedUpdateManyWithoutRecoveryNestedInput
  }

  export type CashRecoveryCreateManyInput = {
    id?: number
    voucherId: number
    expectedAmount?: number
    receivedAmount?: number
    remaining?: number
    status?: string
    updatedAt?: Date | string
  }

  export type CashRecoveryUpdateManyMutationInput = {
    expectedAmount?: IntFieldUpdateOperationsInput | number
    receivedAmount?: IntFieldUpdateOperationsInput | number
    remaining?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CashRecoveryUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    voucherId?: IntFieldUpdateOperationsInput | number
    expectedAmount?: IntFieldUpdateOperationsInput | number
    receivedAmount?: IntFieldUpdateOperationsInput | number
    remaining?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CashPaymentCreateInput = {
    amount?: number
    paymentDate?: Date | string
    paymentMethod?: string | null
    remarks?: string | null
    recovery: CashRecoveryCreateNestedOneWithoutPaymentsInput
  }

  export type CashPaymentUncheckedCreateInput = {
    id?: number
    recoveryId: number
    amount?: number
    paymentDate?: Date | string
    paymentMethod?: string | null
    remarks?: string | null
  }

  export type CashPaymentUpdateInput = {
    amount?: IntFieldUpdateOperationsInput | number
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    recovery?: CashRecoveryUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type CashPaymentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    recoveryId?: IntFieldUpdateOperationsInput | number
    amount?: IntFieldUpdateOperationsInput | number
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CashPaymentCreateManyInput = {
    id?: number
    recoveryId: number
    amount?: number
    paymentDate?: Date | string
    paymentMethod?: string | null
    remarks?: string | null
  }

  export type CashPaymentUpdateManyMutationInput = {
    amount?: IntFieldUpdateOperationsInput | number
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CashPaymentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    recoveryId?: IntFieldUpdateOperationsInput | number
    amount?: IntFieldUpdateOperationsInput | number
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BackupLogCreateInput = {
    backupPath: string
    takenAt?: Date | string
    sizeMb?: Decimal | DecimalJsLike | number | string
  }

  export type BackupLogUncheckedCreateInput = {
    id?: number
    backupPath: string
    takenAt?: Date | string
    sizeMb?: Decimal | DecimalJsLike | number | string
  }

  export type BackupLogUpdateInput = {
    backupPath?: StringFieldUpdateOperationsInput | string
    takenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sizeMb?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type BackupLogUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    backupPath?: StringFieldUpdateOperationsInput | string
    takenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sizeMb?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type BackupLogCreateManyInput = {
    id?: number
    backupPath: string
    takenAt?: Date | string
    sizeMb?: Decimal | DecimalJsLike | number | string
  }

  export type BackupLogUpdateManyMutationInput = {
    backupPath?: StringFieldUpdateOperationsInput | string
    takenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sizeMb?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type BackupLogUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    backupPath?: StringFieldUpdateOperationsInput | string
    takenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sizeMb?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type AuditLogCreateInput = {
    action: string
    entity: string
    entityId?: number | null
    details?: string | null
    performedBy: string
    createdAt?: Date | string
  }

  export type AuditLogUncheckedCreateInput = {
    id?: number
    action: string
    entity: string
    entityId?: number | null
    details?: string | null
    performedBy: string
    createdAt?: Date | string
  }

  export type AuditLogUpdateInput = {
    action?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyInput = {
    id?: number
    action: string
    entity: string
    entityId?: number | null
    details?: string | null
    performedBy: string
    createdAt?: Date | string
  }

  export type AuditLogUpdateManyMutationInput = {
    action?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    performedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExpenseCreateInput = {
    description: string
    amount?: number
    icon?: string
    category?: string
    expenseDate?: Date | string
    createdAt?: Date | string
  }

  export type ExpenseUncheckedCreateInput = {
    id?: number
    description: string
    amount?: number
    icon?: string
    category?: string
    expenseDate?: Date | string
    createdAt?: Date | string
  }

  export type ExpenseUpdateInput = {
    description?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    icon?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    expenseDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExpenseUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    description?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    icon?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    expenseDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExpenseCreateManyInput = {
    id?: number
    description: string
    amount?: number
    icon?: string
    category?: string
    expenseDate?: Date | string
    createdAt?: Date | string
  }

  export type ExpenseUpdateManyMutationInput = {
    description?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    icon?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    expenseDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExpenseUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    description?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    icon?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    expenseDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type GeneralRateListRelationFilter = {
    every?: GeneralRateWhereInput
    some?: GeneralRateWhereInput
    none?: GeneralRateWhereInput
  }

  export type VoucherListRelationFilter = {
    every?: VoucherWhereInput
    some?: VoucherWhereInput
    none?: VoucherWhereInput
  }

  export type BiltyListRelationFilter = {
    every?: BiltyWhereInput
    some?: BiltyWhereInput
    none?: BiltyWhereInput
  }

  export type PartyListRelationFilter = {
    every?: PartyWhereInput
    some?: PartyWhereInput
    none?: PartyWhereInput
  }

  export type GeneralRateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VoucherOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BiltyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PartyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CityCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    isActive?: SortOrder
    deliveryChargeType?: SortOrder
    deliveryChargePercent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CityAvgOrderByAggregateInput = {
    id?: SortOrder
    deliveryChargePercent?: SortOrder
  }

  export type CityMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    isActive?: SortOrder
    deliveryChargeType?: SortOrder
    deliveryChargePercent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CityMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    isActive?: SortOrder
    deliveryChargeType?: SortOrder
    deliveryChargePercent?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CitySumOrderByAggregateInput = {
    id?: SortOrder
    deliveryChargePercent?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type CityRelationFilter = {
    is?: CityWhereInput
    isNot?: CityWhereInput
  }

  export type ItemNullableRelationFilter = {
    is?: ItemWhereInput | null
    isNot?: ItemWhereInput | null
  }

  export type SubItemNullableRelationFilter = {
    is?: SubItemWhereInput | null
    isNot?: SubItemWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PartyCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    subItemId?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    partyType?: SortOrder
    ttEnabled?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PartyAvgOrderByAggregateInput = {
    id?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    subItemId?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
  }

  export type PartyMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    subItemId?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    partyType?: SortOrder
    ttEnabled?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PartyMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    subItemId?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    partyType?: SortOrder
    ttEnabled?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PartySumOrderByAggregateInput = {
    id?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    subItemId?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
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

  export type RateHistoryListRelationFilter = {
    every?: RateHistoryWhereInput
    some?: RateHistoryWhereInput
    none?: RateHistoryWhereInput
  }

  export type SubItemListRelationFilter = {
    every?: SubItemWhereInput
    some?: SubItemWhereInput
    none?: SubItemWhereInput
  }

  export type RateHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SubItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ItemCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    chargeBy?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ItemAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ItemMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    chargeBy?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ItemMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    chargeBy?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ItemSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ItemRelationFilter = {
    is?: ItemWhereInput
    isNot?: ItemWhereInput
  }

  export type SubItemCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    itemId?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
  }

  export type SubItemAvgOrderByAggregateInput = {
    id?: SortOrder
    itemId?: SortOrder
  }

  export type SubItemMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    itemId?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
  }

  export type SubItemMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    itemId?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
  }

  export type SubItemSumOrderByAggregateInput = {
    id?: SortOrder
    itemId?: SortOrder
  }

  export type GeneralRateCountOrderByAggregateInput = {
    id?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    rentRate?: SortOrder
    laborRate?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    subItemId?: SortOrder
  }

  export type GeneralRateAvgOrderByAggregateInput = {
    id?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    rentRate?: SortOrder
    laborRate?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    subItemId?: SortOrder
  }

  export type GeneralRateMaxOrderByAggregateInput = {
    id?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    rentRate?: SortOrder
    laborRate?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    subItemId?: SortOrder
  }

  export type GeneralRateMinOrderByAggregateInput = {
    id?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    rentRate?: SortOrder
    laborRate?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    subItemId?: SortOrder
  }

  export type GeneralRateSumOrderByAggregateInput = {
    id?: SortOrder
    cityId?: SortOrder
    itemId?: SortOrder
    rentRate?: SortOrder
    laborRate?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    subItemId?: SortOrder
  }

  export type RateHistoryCountOrderByAggregateInput = {
    id?: SortOrder
    itemId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    oldRent?: SortOrder
    newRent?: SortOrder
    oldLabor?: SortOrder
    newLabor?: SortOrder
    changedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type RateHistoryAvgOrderByAggregateInput = {
    id?: SortOrder
    itemId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    oldRent?: SortOrder
    newRent?: SortOrder
    oldLabor?: SortOrder
    newLabor?: SortOrder
  }

  export type RateHistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    itemId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    oldRent?: SortOrder
    newRent?: SortOrder
    oldLabor?: SortOrder
    newLabor?: SortOrder
    changedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type RateHistoryMinOrderByAggregateInput = {
    id?: SortOrder
    itemId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    oldRent?: SortOrder
    newRent?: SortOrder
    oldLabor?: SortOrder
    newLabor?: SortOrder
    changedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type RateHistorySumOrderByAggregateInput = {
    id?: SortOrder
    itemId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    oldRent?: SortOrder
    newRent?: SortOrder
    oldLabor?: SortOrder
    newLabor?: SortOrder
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

  export type CashRecoveryNullableRelationFilter = {
    is?: CashRecoveryWhereInput | null
    isNot?: CashRecoveryWhereInput | null
  }

  export type VoucherCountOrderByAggregateInput = {
    id?: SortOrder
    voucherDate?: SortOrder
    vehicleNumber?: SortOrder
    driverName?: SortOrder
    cityId?: SortOrder
    status?: SortOrder
    isPaid?: SortOrder
    totalRent?: SortOrder
    totalLabor?: SortOrder
    totalBiltyCharges?: SortOrder
    totalTt?: SortOrder
    totalAdvance?: SortOrder
    totalCommission?: SortOrder
    deliveryCharges?: SortOrder
    laborTip?: SortOrder
    vehicleRent?: SortOrder
    grandTotal?: SortOrder
    cancelReason?: SortOrder
    dayClosedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type VoucherAvgOrderByAggregateInput = {
    id?: SortOrder
    cityId?: SortOrder
    totalRent?: SortOrder
    totalLabor?: SortOrder
    totalBiltyCharges?: SortOrder
    totalTt?: SortOrder
    totalAdvance?: SortOrder
    totalCommission?: SortOrder
    deliveryCharges?: SortOrder
    laborTip?: SortOrder
    vehicleRent?: SortOrder
    grandTotal?: SortOrder
  }

  export type VoucherMaxOrderByAggregateInput = {
    id?: SortOrder
    voucherDate?: SortOrder
    vehicleNumber?: SortOrder
    driverName?: SortOrder
    cityId?: SortOrder
    status?: SortOrder
    isPaid?: SortOrder
    totalRent?: SortOrder
    totalLabor?: SortOrder
    totalBiltyCharges?: SortOrder
    totalTt?: SortOrder
    totalAdvance?: SortOrder
    totalCommission?: SortOrder
    deliveryCharges?: SortOrder
    laborTip?: SortOrder
    vehicleRent?: SortOrder
    grandTotal?: SortOrder
    cancelReason?: SortOrder
    dayClosedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type VoucherMinOrderByAggregateInput = {
    id?: SortOrder
    voucherDate?: SortOrder
    vehicleNumber?: SortOrder
    driverName?: SortOrder
    cityId?: SortOrder
    status?: SortOrder
    isPaid?: SortOrder
    totalRent?: SortOrder
    totalLabor?: SortOrder
    totalBiltyCharges?: SortOrder
    totalTt?: SortOrder
    totalAdvance?: SortOrder
    totalCommission?: SortOrder
    deliveryCharges?: SortOrder
    laborTip?: SortOrder
    vehicleRent?: SortOrder
    grandTotal?: SortOrder
    cancelReason?: SortOrder
    dayClosedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type VoucherSumOrderByAggregateInput = {
    id?: SortOrder
    cityId?: SortOrder
    totalRent?: SortOrder
    totalLabor?: SortOrder
    totalBiltyCharges?: SortOrder
    totalTt?: SortOrder
    totalAdvance?: SortOrder
    totalCommission?: SortOrder
    deliveryCharges?: SortOrder
    laborTip?: SortOrder
    vehicleRent?: SortOrder
    grandTotal?: SortOrder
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

  export type VoucherNullableRelationFilter = {
    is?: VoucherWhereInput | null
    isNot?: VoucherWhereInput | null
  }

  export type PartyRelationFilter = {
    is?: PartyWhereInput
    isNot?: PartyWhereInput
  }

  export type BiltyCountOrderByAggregateInput = {
    id?: SortOrder
    biltyNumber?: SortOrder
    biltyDate?: SortOrder
    voucherId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    itemId?: SortOrder
    subCity?: SortOrder
    senderName?: SortOrder
    quantity?: SortOrder
    weightQty?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    advance?: SortOrder
    commission?: SortOrder
    isFree?: SortOrder
    isPaid?: SortOrder
    status?: SortOrder
    cancelReason?: SortOrder
    createdAt?: SortOrder
  }

  export type BiltyAvgOrderByAggregateInput = {
    id?: SortOrder
    voucherId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    itemId?: SortOrder
    quantity?: SortOrder
    weightQty?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    advance?: SortOrder
    commission?: SortOrder
  }

  export type BiltyMaxOrderByAggregateInput = {
    id?: SortOrder
    biltyNumber?: SortOrder
    biltyDate?: SortOrder
    voucherId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    itemId?: SortOrder
    subCity?: SortOrder
    senderName?: SortOrder
    quantity?: SortOrder
    weightQty?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    advance?: SortOrder
    commission?: SortOrder
    isFree?: SortOrder
    isPaid?: SortOrder
    status?: SortOrder
    cancelReason?: SortOrder
    createdAt?: SortOrder
  }

  export type BiltyMinOrderByAggregateInput = {
    id?: SortOrder
    biltyNumber?: SortOrder
    biltyDate?: SortOrder
    voucherId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    itemId?: SortOrder
    subCity?: SortOrder
    senderName?: SortOrder
    quantity?: SortOrder
    weightQty?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    advance?: SortOrder
    commission?: SortOrder
    isFree?: SortOrder
    isPaid?: SortOrder
    status?: SortOrder
    cancelReason?: SortOrder
    createdAt?: SortOrder
  }

  export type BiltySumOrderByAggregateInput = {
    id?: SortOrder
    voucherId?: SortOrder
    cityId?: SortOrder
    partyId?: SortOrder
    itemId?: SortOrder
    quantity?: SortOrder
    weightQty?: SortOrder
    rent?: SortOrder
    labor?: SortOrder
    biltyCharges?: SortOrder
    tt?: SortOrder
    advance?: SortOrder
    commission?: SortOrder
  }

  export type VoucherRelationFilter = {
    is?: VoucherWhereInput
    isNot?: VoucherWhereInput
  }

  export type CashPaymentListRelationFilter = {
    every?: CashPaymentWhereInput
    some?: CashPaymentWhereInput
    none?: CashPaymentWhereInput
  }

  export type CashPaymentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CashRecoveryCountOrderByAggregateInput = {
    id?: SortOrder
    voucherId?: SortOrder
    expectedAmount?: SortOrder
    receivedAmount?: SortOrder
    remaining?: SortOrder
    status?: SortOrder
    updatedAt?: SortOrder
  }

  export type CashRecoveryAvgOrderByAggregateInput = {
    id?: SortOrder
    voucherId?: SortOrder
    expectedAmount?: SortOrder
    receivedAmount?: SortOrder
    remaining?: SortOrder
  }

  export type CashRecoveryMaxOrderByAggregateInput = {
    id?: SortOrder
    voucherId?: SortOrder
    expectedAmount?: SortOrder
    receivedAmount?: SortOrder
    remaining?: SortOrder
    status?: SortOrder
    updatedAt?: SortOrder
  }

  export type CashRecoveryMinOrderByAggregateInput = {
    id?: SortOrder
    voucherId?: SortOrder
    expectedAmount?: SortOrder
    receivedAmount?: SortOrder
    remaining?: SortOrder
    status?: SortOrder
    updatedAt?: SortOrder
  }

  export type CashRecoverySumOrderByAggregateInput = {
    id?: SortOrder
    voucherId?: SortOrder
    expectedAmount?: SortOrder
    receivedAmount?: SortOrder
    remaining?: SortOrder
  }

  export type CashRecoveryRelationFilter = {
    is?: CashRecoveryWhereInput
    isNot?: CashRecoveryWhereInput
  }

  export type CashPaymentCountOrderByAggregateInput = {
    id?: SortOrder
    recoveryId?: SortOrder
    amount?: SortOrder
    paymentDate?: SortOrder
    paymentMethod?: SortOrder
    remarks?: SortOrder
  }

  export type CashPaymentAvgOrderByAggregateInput = {
    id?: SortOrder
    recoveryId?: SortOrder
    amount?: SortOrder
  }

  export type CashPaymentMaxOrderByAggregateInput = {
    id?: SortOrder
    recoveryId?: SortOrder
    amount?: SortOrder
    paymentDate?: SortOrder
    paymentMethod?: SortOrder
    remarks?: SortOrder
  }

  export type CashPaymentMinOrderByAggregateInput = {
    id?: SortOrder
    recoveryId?: SortOrder
    amount?: SortOrder
    paymentDate?: SortOrder
    paymentMethod?: SortOrder
    remarks?: SortOrder
  }

  export type CashPaymentSumOrderByAggregateInput = {
    id?: SortOrder
    recoveryId?: SortOrder
    amount?: SortOrder
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type BackupLogCountOrderByAggregateInput = {
    id?: SortOrder
    backupPath?: SortOrder
    takenAt?: SortOrder
    sizeMb?: SortOrder
  }

  export type BackupLogAvgOrderByAggregateInput = {
    id?: SortOrder
    sizeMb?: SortOrder
  }

  export type BackupLogMaxOrderByAggregateInput = {
    id?: SortOrder
    backupPath?: SortOrder
    takenAt?: SortOrder
    sizeMb?: SortOrder
  }

  export type BackupLogMinOrderByAggregateInput = {
    id?: SortOrder
    backupPath?: SortOrder
    takenAt?: SortOrder
    sizeMb?: SortOrder
  }

  export type BackupLogSumOrderByAggregateInput = {
    id?: SortOrder
    sizeMb?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type AuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    details?: SortOrder
    performedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogAvgOrderByAggregateInput = {
    id?: SortOrder
    entityId?: SortOrder
  }

  export type AuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    details?: SortOrder
    performedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    details?: SortOrder
    performedBy?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogSumOrderByAggregateInput = {
    id?: SortOrder
    entityId?: SortOrder
  }

  export type ExpenseCountOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    amount?: SortOrder
    icon?: SortOrder
    category?: SortOrder
    expenseDate?: SortOrder
    createdAt?: SortOrder
  }

  export type ExpenseAvgOrderByAggregateInput = {
    id?: SortOrder
    amount?: SortOrder
  }

  export type ExpenseMaxOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    amount?: SortOrder
    icon?: SortOrder
    category?: SortOrder
    expenseDate?: SortOrder
    createdAt?: SortOrder
  }

  export type ExpenseMinOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    amount?: SortOrder
    icon?: SortOrder
    category?: SortOrder
    expenseDate?: SortOrder
    createdAt?: SortOrder
  }

  export type ExpenseSumOrderByAggregateInput = {
    id?: SortOrder
    amount?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type GeneralRateCreateNestedManyWithoutCityInput = {
    create?: XOR<GeneralRateCreateWithoutCityInput, GeneralRateUncheckedCreateWithoutCityInput> | GeneralRateCreateWithoutCityInput[] | GeneralRateUncheckedCreateWithoutCityInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutCityInput | GeneralRateCreateOrConnectWithoutCityInput[]
    createMany?: GeneralRateCreateManyCityInputEnvelope
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
  }

  export type VoucherCreateNestedManyWithoutCityInput = {
    create?: XOR<VoucherCreateWithoutCityInput, VoucherUncheckedCreateWithoutCityInput> | VoucherCreateWithoutCityInput[] | VoucherUncheckedCreateWithoutCityInput[]
    connectOrCreate?: VoucherCreateOrConnectWithoutCityInput | VoucherCreateOrConnectWithoutCityInput[]
    createMany?: VoucherCreateManyCityInputEnvelope
    connect?: VoucherWhereUniqueInput | VoucherWhereUniqueInput[]
  }

  export type BiltyCreateNestedManyWithoutCityInput = {
    create?: XOR<BiltyCreateWithoutCityInput, BiltyUncheckedCreateWithoutCityInput> | BiltyCreateWithoutCityInput[] | BiltyUncheckedCreateWithoutCityInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutCityInput | BiltyCreateOrConnectWithoutCityInput[]
    createMany?: BiltyCreateManyCityInputEnvelope
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
  }

  export type PartyCreateNestedManyWithoutCityInput = {
    create?: XOR<PartyCreateWithoutCityInput, PartyUncheckedCreateWithoutCityInput> | PartyCreateWithoutCityInput[] | PartyUncheckedCreateWithoutCityInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutCityInput | PartyCreateOrConnectWithoutCityInput[]
    createMany?: PartyCreateManyCityInputEnvelope
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
  }

  export type GeneralRateUncheckedCreateNestedManyWithoutCityInput = {
    create?: XOR<GeneralRateCreateWithoutCityInput, GeneralRateUncheckedCreateWithoutCityInput> | GeneralRateCreateWithoutCityInput[] | GeneralRateUncheckedCreateWithoutCityInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutCityInput | GeneralRateCreateOrConnectWithoutCityInput[]
    createMany?: GeneralRateCreateManyCityInputEnvelope
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
  }

  export type VoucherUncheckedCreateNestedManyWithoutCityInput = {
    create?: XOR<VoucherCreateWithoutCityInput, VoucherUncheckedCreateWithoutCityInput> | VoucherCreateWithoutCityInput[] | VoucherUncheckedCreateWithoutCityInput[]
    connectOrCreate?: VoucherCreateOrConnectWithoutCityInput | VoucherCreateOrConnectWithoutCityInput[]
    createMany?: VoucherCreateManyCityInputEnvelope
    connect?: VoucherWhereUniqueInput | VoucherWhereUniqueInput[]
  }

  export type BiltyUncheckedCreateNestedManyWithoutCityInput = {
    create?: XOR<BiltyCreateWithoutCityInput, BiltyUncheckedCreateWithoutCityInput> | BiltyCreateWithoutCityInput[] | BiltyUncheckedCreateWithoutCityInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutCityInput | BiltyCreateOrConnectWithoutCityInput[]
    createMany?: BiltyCreateManyCityInputEnvelope
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
  }

  export type PartyUncheckedCreateNestedManyWithoutCityInput = {
    create?: XOR<PartyCreateWithoutCityInput, PartyUncheckedCreateWithoutCityInput> | PartyCreateWithoutCityInput[] | PartyUncheckedCreateWithoutCityInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutCityInput | PartyCreateOrConnectWithoutCityInput[]
    createMany?: PartyCreateManyCityInputEnvelope
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type GeneralRateUpdateManyWithoutCityNestedInput = {
    create?: XOR<GeneralRateCreateWithoutCityInput, GeneralRateUncheckedCreateWithoutCityInput> | GeneralRateCreateWithoutCityInput[] | GeneralRateUncheckedCreateWithoutCityInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutCityInput | GeneralRateCreateOrConnectWithoutCityInput[]
    upsert?: GeneralRateUpsertWithWhereUniqueWithoutCityInput | GeneralRateUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: GeneralRateCreateManyCityInputEnvelope
    set?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    disconnect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    delete?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    update?: GeneralRateUpdateWithWhereUniqueWithoutCityInput | GeneralRateUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: GeneralRateUpdateManyWithWhereWithoutCityInput | GeneralRateUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: GeneralRateScalarWhereInput | GeneralRateScalarWhereInput[]
  }

  export type VoucherUpdateManyWithoutCityNestedInput = {
    create?: XOR<VoucherCreateWithoutCityInput, VoucherUncheckedCreateWithoutCityInput> | VoucherCreateWithoutCityInput[] | VoucherUncheckedCreateWithoutCityInput[]
    connectOrCreate?: VoucherCreateOrConnectWithoutCityInput | VoucherCreateOrConnectWithoutCityInput[]
    upsert?: VoucherUpsertWithWhereUniqueWithoutCityInput | VoucherUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: VoucherCreateManyCityInputEnvelope
    set?: VoucherWhereUniqueInput | VoucherWhereUniqueInput[]
    disconnect?: VoucherWhereUniqueInput | VoucherWhereUniqueInput[]
    delete?: VoucherWhereUniqueInput | VoucherWhereUniqueInput[]
    connect?: VoucherWhereUniqueInput | VoucherWhereUniqueInput[]
    update?: VoucherUpdateWithWhereUniqueWithoutCityInput | VoucherUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: VoucherUpdateManyWithWhereWithoutCityInput | VoucherUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: VoucherScalarWhereInput | VoucherScalarWhereInput[]
  }

  export type BiltyUpdateManyWithoutCityNestedInput = {
    create?: XOR<BiltyCreateWithoutCityInput, BiltyUncheckedCreateWithoutCityInput> | BiltyCreateWithoutCityInput[] | BiltyUncheckedCreateWithoutCityInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutCityInput | BiltyCreateOrConnectWithoutCityInput[]
    upsert?: BiltyUpsertWithWhereUniqueWithoutCityInput | BiltyUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: BiltyCreateManyCityInputEnvelope
    set?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    disconnect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    delete?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    update?: BiltyUpdateWithWhereUniqueWithoutCityInput | BiltyUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: BiltyUpdateManyWithWhereWithoutCityInput | BiltyUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: BiltyScalarWhereInput | BiltyScalarWhereInput[]
  }

  export type PartyUpdateManyWithoutCityNestedInput = {
    create?: XOR<PartyCreateWithoutCityInput, PartyUncheckedCreateWithoutCityInput> | PartyCreateWithoutCityInput[] | PartyUncheckedCreateWithoutCityInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutCityInput | PartyCreateOrConnectWithoutCityInput[]
    upsert?: PartyUpsertWithWhereUniqueWithoutCityInput | PartyUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: PartyCreateManyCityInputEnvelope
    set?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    disconnect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    delete?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    update?: PartyUpdateWithWhereUniqueWithoutCityInput | PartyUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: PartyUpdateManyWithWhereWithoutCityInput | PartyUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: PartyScalarWhereInput | PartyScalarWhereInput[]
  }

  export type GeneralRateUncheckedUpdateManyWithoutCityNestedInput = {
    create?: XOR<GeneralRateCreateWithoutCityInput, GeneralRateUncheckedCreateWithoutCityInput> | GeneralRateCreateWithoutCityInput[] | GeneralRateUncheckedCreateWithoutCityInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutCityInput | GeneralRateCreateOrConnectWithoutCityInput[]
    upsert?: GeneralRateUpsertWithWhereUniqueWithoutCityInput | GeneralRateUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: GeneralRateCreateManyCityInputEnvelope
    set?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    disconnect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    delete?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    update?: GeneralRateUpdateWithWhereUniqueWithoutCityInput | GeneralRateUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: GeneralRateUpdateManyWithWhereWithoutCityInput | GeneralRateUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: GeneralRateScalarWhereInput | GeneralRateScalarWhereInput[]
  }

  export type VoucherUncheckedUpdateManyWithoutCityNestedInput = {
    create?: XOR<VoucherCreateWithoutCityInput, VoucherUncheckedCreateWithoutCityInput> | VoucherCreateWithoutCityInput[] | VoucherUncheckedCreateWithoutCityInput[]
    connectOrCreate?: VoucherCreateOrConnectWithoutCityInput | VoucherCreateOrConnectWithoutCityInput[]
    upsert?: VoucherUpsertWithWhereUniqueWithoutCityInput | VoucherUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: VoucherCreateManyCityInputEnvelope
    set?: VoucherWhereUniqueInput | VoucherWhereUniqueInput[]
    disconnect?: VoucherWhereUniqueInput | VoucherWhereUniqueInput[]
    delete?: VoucherWhereUniqueInput | VoucherWhereUniqueInput[]
    connect?: VoucherWhereUniqueInput | VoucherWhereUniqueInput[]
    update?: VoucherUpdateWithWhereUniqueWithoutCityInput | VoucherUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: VoucherUpdateManyWithWhereWithoutCityInput | VoucherUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: VoucherScalarWhereInput | VoucherScalarWhereInput[]
  }

  export type BiltyUncheckedUpdateManyWithoutCityNestedInput = {
    create?: XOR<BiltyCreateWithoutCityInput, BiltyUncheckedCreateWithoutCityInput> | BiltyCreateWithoutCityInput[] | BiltyUncheckedCreateWithoutCityInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutCityInput | BiltyCreateOrConnectWithoutCityInput[]
    upsert?: BiltyUpsertWithWhereUniqueWithoutCityInput | BiltyUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: BiltyCreateManyCityInputEnvelope
    set?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    disconnect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    delete?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    update?: BiltyUpdateWithWhereUniqueWithoutCityInput | BiltyUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: BiltyUpdateManyWithWhereWithoutCityInput | BiltyUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: BiltyScalarWhereInput | BiltyScalarWhereInput[]
  }

  export type PartyUncheckedUpdateManyWithoutCityNestedInput = {
    create?: XOR<PartyCreateWithoutCityInput, PartyUncheckedCreateWithoutCityInput> | PartyCreateWithoutCityInput[] | PartyUncheckedCreateWithoutCityInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutCityInput | PartyCreateOrConnectWithoutCityInput[]
    upsert?: PartyUpsertWithWhereUniqueWithoutCityInput | PartyUpsertWithWhereUniqueWithoutCityInput[]
    createMany?: PartyCreateManyCityInputEnvelope
    set?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    disconnect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    delete?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    update?: PartyUpdateWithWhereUniqueWithoutCityInput | PartyUpdateWithWhereUniqueWithoutCityInput[]
    updateMany?: PartyUpdateManyWithWhereWithoutCityInput | PartyUpdateManyWithWhereWithoutCityInput[]
    deleteMany?: PartyScalarWhereInput | PartyScalarWhereInput[]
  }

  export type CityCreateNestedOneWithoutPartiesInput = {
    create?: XOR<CityCreateWithoutPartiesInput, CityUncheckedCreateWithoutPartiesInput>
    connectOrCreate?: CityCreateOrConnectWithoutPartiesInput
    connect?: CityWhereUniqueInput
  }

  export type ItemCreateNestedOneWithoutPartiesInput = {
    create?: XOR<ItemCreateWithoutPartiesInput, ItemUncheckedCreateWithoutPartiesInput>
    connectOrCreate?: ItemCreateOrConnectWithoutPartiesInput
    connect?: ItemWhereUniqueInput
  }

  export type SubItemCreateNestedOneWithoutPartiesInput = {
    create?: XOR<SubItemCreateWithoutPartiesInput, SubItemUncheckedCreateWithoutPartiesInput>
    connectOrCreate?: SubItemCreateOrConnectWithoutPartiesInput
    connect?: SubItemWhereUniqueInput
  }

  export type BiltyCreateNestedManyWithoutPartyInput = {
    create?: XOR<BiltyCreateWithoutPartyInput, BiltyUncheckedCreateWithoutPartyInput> | BiltyCreateWithoutPartyInput[] | BiltyUncheckedCreateWithoutPartyInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutPartyInput | BiltyCreateOrConnectWithoutPartyInput[]
    createMany?: BiltyCreateManyPartyInputEnvelope
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
  }

  export type BiltyUncheckedCreateNestedManyWithoutPartyInput = {
    create?: XOR<BiltyCreateWithoutPartyInput, BiltyUncheckedCreateWithoutPartyInput> | BiltyCreateWithoutPartyInput[] | BiltyUncheckedCreateWithoutPartyInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutPartyInput | BiltyCreateOrConnectWithoutPartyInput[]
    createMany?: BiltyCreateManyPartyInputEnvelope
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
  }

  export type CityUpdateOneRequiredWithoutPartiesNestedInput = {
    create?: XOR<CityCreateWithoutPartiesInput, CityUncheckedCreateWithoutPartiesInput>
    connectOrCreate?: CityCreateOrConnectWithoutPartiesInput
    upsert?: CityUpsertWithoutPartiesInput
    connect?: CityWhereUniqueInput
    update?: XOR<XOR<CityUpdateToOneWithWhereWithoutPartiesInput, CityUpdateWithoutPartiesInput>, CityUncheckedUpdateWithoutPartiesInput>
  }

  export type ItemUpdateOneWithoutPartiesNestedInput = {
    create?: XOR<ItemCreateWithoutPartiesInput, ItemUncheckedCreateWithoutPartiesInput>
    connectOrCreate?: ItemCreateOrConnectWithoutPartiesInput
    upsert?: ItemUpsertWithoutPartiesInput
    disconnect?: ItemWhereInput | boolean
    delete?: ItemWhereInput | boolean
    connect?: ItemWhereUniqueInput
    update?: XOR<XOR<ItemUpdateToOneWithWhereWithoutPartiesInput, ItemUpdateWithoutPartiesInput>, ItemUncheckedUpdateWithoutPartiesInput>
  }

  export type SubItemUpdateOneWithoutPartiesNestedInput = {
    create?: XOR<SubItemCreateWithoutPartiesInput, SubItemUncheckedCreateWithoutPartiesInput>
    connectOrCreate?: SubItemCreateOrConnectWithoutPartiesInput
    upsert?: SubItemUpsertWithoutPartiesInput
    disconnect?: SubItemWhereInput | boolean
    delete?: SubItemWhereInput | boolean
    connect?: SubItemWhereUniqueInput
    update?: XOR<XOR<SubItemUpdateToOneWithWhereWithoutPartiesInput, SubItemUpdateWithoutPartiesInput>, SubItemUncheckedUpdateWithoutPartiesInput>
  }

  export type BiltyUpdateManyWithoutPartyNestedInput = {
    create?: XOR<BiltyCreateWithoutPartyInput, BiltyUncheckedCreateWithoutPartyInput> | BiltyCreateWithoutPartyInput[] | BiltyUncheckedCreateWithoutPartyInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutPartyInput | BiltyCreateOrConnectWithoutPartyInput[]
    upsert?: BiltyUpsertWithWhereUniqueWithoutPartyInput | BiltyUpsertWithWhereUniqueWithoutPartyInput[]
    createMany?: BiltyCreateManyPartyInputEnvelope
    set?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    disconnect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    delete?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    update?: BiltyUpdateWithWhereUniqueWithoutPartyInput | BiltyUpdateWithWhereUniqueWithoutPartyInput[]
    updateMany?: BiltyUpdateManyWithWhereWithoutPartyInput | BiltyUpdateManyWithWhereWithoutPartyInput[]
    deleteMany?: BiltyScalarWhereInput | BiltyScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BiltyUncheckedUpdateManyWithoutPartyNestedInput = {
    create?: XOR<BiltyCreateWithoutPartyInput, BiltyUncheckedCreateWithoutPartyInput> | BiltyCreateWithoutPartyInput[] | BiltyUncheckedCreateWithoutPartyInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutPartyInput | BiltyCreateOrConnectWithoutPartyInput[]
    upsert?: BiltyUpsertWithWhereUniqueWithoutPartyInput | BiltyUpsertWithWhereUniqueWithoutPartyInput[]
    createMany?: BiltyCreateManyPartyInputEnvelope
    set?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    disconnect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    delete?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    update?: BiltyUpdateWithWhereUniqueWithoutPartyInput | BiltyUpdateWithWhereUniqueWithoutPartyInput[]
    updateMany?: BiltyUpdateManyWithWhereWithoutPartyInput | BiltyUpdateManyWithWhereWithoutPartyInput[]
    deleteMany?: BiltyScalarWhereInput | BiltyScalarWhereInput[]
  }

  export type GeneralRateCreateNestedManyWithoutItemInput = {
    create?: XOR<GeneralRateCreateWithoutItemInput, GeneralRateUncheckedCreateWithoutItemInput> | GeneralRateCreateWithoutItemInput[] | GeneralRateUncheckedCreateWithoutItemInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutItemInput | GeneralRateCreateOrConnectWithoutItemInput[]
    createMany?: GeneralRateCreateManyItemInputEnvelope
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
  }

  export type BiltyCreateNestedManyWithoutItemInput = {
    create?: XOR<BiltyCreateWithoutItemInput, BiltyUncheckedCreateWithoutItemInput> | BiltyCreateWithoutItemInput[] | BiltyUncheckedCreateWithoutItemInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutItemInput | BiltyCreateOrConnectWithoutItemInput[]
    createMany?: BiltyCreateManyItemInputEnvelope
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
  }

  export type RateHistoryCreateNestedManyWithoutItemInput = {
    create?: XOR<RateHistoryCreateWithoutItemInput, RateHistoryUncheckedCreateWithoutItemInput> | RateHistoryCreateWithoutItemInput[] | RateHistoryUncheckedCreateWithoutItemInput[]
    connectOrCreate?: RateHistoryCreateOrConnectWithoutItemInput | RateHistoryCreateOrConnectWithoutItemInput[]
    createMany?: RateHistoryCreateManyItemInputEnvelope
    connect?: RateHistoryWhereUniqueInput | RateHistoryWhereUniqueInput[]
  }

  export type PartyCreateNestedManyWithoutItemInput = {
    create?: XOR<PartyCreateWithoutItemInput, PartyUncheckedCreateWithoutItemInput> | PartyCreateWithoutItemInput[] | PartyUncheckedCreateWithoutItemInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutItemInput | PartyCreateOrConnectWithoutItemInput[]
    createMany?: PartyCreateManyItemInputEnvelope
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
  }

  export type SubItemCreateNestedManyWithoutItemInput = {
    create?: XOR<SubItemCreateWithoutItemInput, SubItemUncheckedCreateWithoutItemInput> | SubItemCreateWithoutItemInput[] | SubItemUncheckedCreateWithoutItemInput[]
    connectOrCreate?: SubItemCreateOrConnectWithoutItemInput | SubItemCreateOrConnectWithoutItemInput[]
    createMany?: SubItemCreateManyItemInputEnvelope
    connect?: SubItemWhereUniqueInput | SubItemWhereUniqueInput[]
  }

  export type GeneralRateUncheckedCreateNestedManyWithoutItemInput = {
    create?: XOR<GeneralRateCreateWithoutItemInput, GeneralRateUncheckedCreateWithoutItemInput> | GeneralRateCreateWithoutItemInput[] | GeneralRateUncheckedCreateWithoutItemInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutItemInput | GeneralRateCreateOrConnectWithoutItemInput[]
    createMany?: GeneralRateCreateManyItemInputEnvelope
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
  }

  export type BiltyUncheckedCreateNestedManyWithoutItemInput = {
    create?: XOR<BiltyCreateWithoutItemInput, BiltyUncheckedCreateWithoutItemInput> | BiltyCreateWithoutItemInput[] | BiltyUncheckedCreateWithoutItemInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutItemInput | BiltyCreateOrConnectWithoutItemInput[]
    createMany?: BiltyCreateManyItemInputEnvelope
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
  }

  export type RateHistoryUncheckedCreateNestedManyWithoutItemInput = {
    create?: XOR<RateHistoryCreateWithoutItemInput, RateHistoryUncheckedCreateWithoutItemInput> | RateHistoryCreateWithoutItemInput[] | RateHistoryUncheckedCreateWithoutItemInput[]
    connectOrCreate?: RateHistoryCreateOrConnectWithoutItemInput | RateHistoryCreateOrConnectWithoutItemInput[]
    createMany?: RateHistoryCreateManyItemInputEnvelope
    connect?: RateHistoryWhereUniqueInput | RateHistoryWhereUniqueInput[]
  }

  export type PartyUncheckedCreateNestedManyWithoutItemInput = {
    create?: XOR<PartyCreateWithoutItemInput, PartyUncheckedCreateWithoutItemInput> | PartyCreateWithoutItemInput[] | PartyUncheckedCreateWithoutItemInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutItemInput | PartyCreateOrConnectWithoutItemInput[]
    createMany?: PartyCreateManyItemInputEnvelope
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
  }

  export type SubItemUncheckedCreateNestedManyWithoutItemInput = {
    create?: XOR<SubItemCreateWithoutItemInput, SubItemUncheckedCreateWithoutItemInput> | SubItemCreateWithoutItemInput[] | SubItemUncheckedCreateWithoutItemInput[]
    connectOrCreate?: SubItemCreateOrConnectWithoutItemInput | SubItemCreateOrConnectWithoutItemInput[]
    createMany?: SubItemCreateManyItemInputEnvelope
    connect?: SubItemWhereUniqueInput | SubItemWhereUniqueInput[]
  }

  export type GeneralRateUpdateManyWithoutItemNestedInput = {
    create?: XOR<GeneralRateCreateWithoutItemInput, GeneralRateUncheckedCreateWithoutItemInput> | GeneralRateCreateWithoutItemInput[] | GeneralRateUncheckedCreateWithoutItemInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutItemInput | GeneralRateCreateOrConnectWithoutItemInput[]
    upsert?: GeneralRateUpsertWithWhereUniqueWithoutItemInput | GeneralRateUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: GeneralRateCreateManyItemInputEnvelope
    set?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    disconnect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    delete?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    update?: GeneralRateUpdateWithWhereUniqueWithoutItemInput | GeneralRateUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: GeneralRateUpdateManyWithWhereWithoutItemInput | GeneralRateUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: GeneralRateScalarWhereInput | GeneralRateScalarWhereInput[]
  }

  export type BiltyUpdateManyWithoutItemNestedInput = {
    create?: XOR<BiltyCreateWithoutItemInput, BiltyUncheckedCreateWithoutItemInput> | BiltyCreateWithoutItemInput[] | BiltyUncheckedCreateWithoutItemInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutItemInput | BiltyCreateOrConnectWithoutItemInput[]
    upsert?: BiltyUpsertWithWhereUniqueWithoutItemInput | BiltyUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: BiltyCreateManyItemInputEnvelope
    set?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    disconnect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    delete?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    update?: BiltyUpdateWithWhereUniqueWithoutItemInput | BiltyUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: BiltyUpdateManyWithWhereWithoutItemInput | BiltyUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: BiltyScalarWhereInput | BiltyScalarWhereInput[]
  }

  export type RateHistoryUpdateManyWithoutItemNestedInput = {
    create?: XOR<RateHistoryCreateWithoutItemInput, RateHistoryUncheckedCreateWithoutItemInput> | RateHistoryCreateWithoutItemInput[] | RateHistoryUncheckedCreateWithoutItemInput[]
    connectOrCreate?: RateHistoryCreateOrConnectWithoutItemInput | RateHistoryCreateOrConnectWithoutItemInput[]
    upsert?: RateHistoryUpsertWithWhereUniqueWithoutItemInput | RateHistoryUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: RateHistoryCreateManyItemInputEnvelope
    set?: RateHistoryWhereUniqueInput | RateHistoryWhereUniqueInput[]
    disconnect?: RateHistoryWhereUniqueInput | RateHistoryWhereUniqueInput[]
    delete?: RateHistoryWhereUniqueInput | RateHistoryWhereUniqueInput[]
    connect?: RateHistoryWhereUniqueInput | RateHistoryWhereUniqueInput[]
    update?: RateHistoryUpdateWithWhereUniqueWithoutItemInput | RateHistoryUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: RateHistoryUpdateManyWithWhereWithoutItemInput | RateHistoryUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: RateHistoryScalarWhereInput | RateHistoryScalarWhereInput[]
  }

  export type PartyUpdateManyWithoutItemNestedInput = {
    create?: XOR<PartyCreateWithoutItemInput, PartyUncheckedCreateWithoutItemInput> | PartyCreateWithoutItemInput[] | PartyUncheckedCreateWithoutItemInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutItemInput | PartyCreateOrConnectWithoutItemInput[]
    upsert?: PartyUpsertWithWhereUniqueWithoutItemInput | PartyUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: PartyCreateManyItemInputEnvelope
    set?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    disconnect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    delete?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    update?: PartyUpdateWithWhereUniqueWithoutItemInput | PartyUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: PartyUpdateManyWithWhereWithoutItemInput | PartyUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: PartyScalarWhereInput | PartyScalarWhereInput[]
  }

  export type SubItemUpdateManyWithoutItemNestedInput = {
    create?: XOR<SubItemCreateWithoutItemInput, SubItemUncheckedCreateWithoutItemInput> | SubItemCreateWithoutItemInput[] | SubItemUncheckedCreateWithoutItemInput[]
    connectOrCreate?: SubItemCreateOrConnectWithoutItemInput | SubItemCreateOrConnectWithoutItemInput[]
    upsert?: SubItemUpsertWithWhereUniqueWithoutItemInput | SubItemUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: SubItemCreateManyItemInputEnvelope
    set?: SubItemWhereUniqueInput | SubItemWhereUniqueInput[]
    disconnect?: SubItemWhereUniqueInput | SubItemWhereUniqueInput[]
    delete?: SubItemWhereUniqueInput | SubItemWhereUniqueInput[]
    connect?: SubItemWhereUniqueInput | SubItemWhereUniqueInput[]
    update?: SubItemUpdateWithWhereUniqueWithoutItemInput | SubItemUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: SubItemUpdateManyWithWhereWithoutItemInput | SubItemUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: SubItemScalarWhereInput | SubItemScalarWhereInput[]
  }

  export type GeneralRateUncheckedUpdateManyWithoutItemNestedInput = {
    create?: XOR<GeneralRateCreateWithoutItemInput, GeneralRateUncheckedCreateWithoutItemInput> | GeneralRateCreateWithoutItemInput[] | GeneralRateUncheckedCreateWithoutItemInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutItemInput | GeneralRateCreateOrConnectWithoutItemInput[]
    upsert?: GeneralRateUpsertWithWhereUniqueWithoutItemInput | GeneralRateUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: GeneralRateCreateManyItemInputEnvelope
    set?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    disconnect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    delete?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    update?: GeneralRateUpdateWithWhereUniqueWithoutItemInput | GeneralRateUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: GeneralRateUpdateManyWithWhereWithoutItemInput | GeneralRateUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: GeneralRateScalarWhereInput | GeneralRateScalarWhereInput[]
  }

  export type BiltyUncheckedUpdateManyWithoutItemNestedInput = {
    create?: XOR<BiltyCreateWithoutItemInput, BiltyUncheckedCreateWithoutItemInput> | BiltyCreateWithoutItemInput[] | BiltyUncheckedCreateWithoutItemInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutItemInput | BiltyCreateOrConnectWithoutItemInput[]
    upsert?: BiltyUpsertWithWhereUniqueWithoutItemInput | BiltyUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: BiltyCreateManyItemInputEnvelope
    set?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    disconnect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    delete?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    update?: BiltyUpdateWithWhereUniqueWithoutItemInput | BiltyUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: BiltyUpdateManyWithWhereWithoutItemInput | BiltyUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: BiltyScalarWhereInput | BiltyScalarWhereInput[]
  }

  export type RateHistoryUncheckedUpdateManyWithoutItemNestedInput = {
    create?: XOR<RateHistoryCreateWithoutItemInput, RateHistoryUncheckedCreateWithoutItemInput> | RateHistoryCreateWithoutItemInput[] | RateHistoryUncheckedCreateWithoutItemInput[]
    connectOrCreate?: RateHistoryCreateOrConnectWithoutItemInput | RateHistoryCreateOrConnectWithoutItemInput[]
    upsert?: RateHistoryUpsertWithWhereUniqueWithoutItemInput | RateHistoryUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: RateHistoryCreateManyItemInputEnvelope
    set?: RateHistoryWhereUniqueInput | RateHistoryWhereUniqueInput[]
    disconnect?: RateHistoryWhereUniqueInput | RateHistoryWhereUniqueInput[]
    delete?: RateHistoryWhereUniqueInput | RateHistoryWhereUniqueInput[]
    connect?: RateHistoryWhereUniqueInput | RateHistoryWhereUniqueInput[]
    update?: RateHistoryUpdateWithWhereUniqueWithoutItemInput | RateHistoryUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: RateHistoryUpdateManyWithWhereWithoutItemInput | RateHistoryUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: RateHistoryScalarWhereInput | RateHistoryScalarWhereInput[]
  }

  export type PartyUncheckedUpdateManyWithoutItemNestedInput = {
    create?: XOR<PartyCreateWithoutItemInput, PartyUncheckedCreateWithoutItemInput> | PartyCreateWithoutItemInput[] | PartyUncheckedCreateWithoutItemInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutItemInput | PartyCreateOrConnectWithoutItemInput[]
    upsert?: PartyUpsertWithWhereUniqueWithoutItemInput | PartyUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: PartyCreateManyItemInputEnvelope
    set?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    disconnect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    delete?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    update?: PartyUpdateWithWhereUniqueWithoutItemInput | PartyUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: PartyUpdateManyWithWhereWithoutItemInput | PartyUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: PartyScalarWhereInput | PartyScalarWhereInput[]
  }

  export type SubItemUncheckedUpdateManyWithoutItemNestedInput = {
    create?: XOR<SubItemCreateWithoutItemInput, SubItemUncheckedCreateWithoutItemInput> | SubItemCreateWithoutItemInput[] | SubItemUncheckedCreateWithoutItemInput[]
    connectOrCreate?: SubItemCreateOrConnectWithoutItemInput | SubItemCreateOrConnectWithoutItemInput[]
    upsert?: SubItemUpsertWithWhereUniqueWithoutItemInput | SubItemUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: SubItemCreateManyItemInputEnvelope
    set?: SubItemWhereUniqueInput | SubItemWhereUniqueInput[]
    disconnect?: SubItemWhereUniqueInput | SubItemWhereUniqueInput[]
    delete?: SubItemWhereUniqueInput | SubItemWhereUniqueInput[]
    connect?: SubItemWhereUniqueInput | SubItemWhereUniqueInput[]
    update?: SubItemUpdateWithWhereUniqueWithoutItemInput | SubItemUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: SubItemUpdateManyWithWhereWithoutItemInput | SubItemUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: SubItemScalarWhereInput | SubItemScalarWhereInput[]
  }

  export type ItemCreateNestedOneWithoutSubItemsInput = {
    create?: XOR<ItemCreateWithoutSubItemsInput, ItemUncheckedCreateWithoutSubItemsInput>
    connectOrCreate?: ItemCreateOrConnectWithoutSubItemsInput
    connect?: ItemWhereUniqueInput
  }

  export type PartyCreateNestedManyWithoutSubItemInput = {
    create?: XOR<PartyCreateWithoutSubItemInput, PartyUncheckedCreateWithoutSubItemInput> | PartyCreateWithoutSubItemInput[] | PartyUncheckedCreateWithoutSubItemInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutSubItemInput | PartyCreateOrConnectWithoutSubItemInput[]
    createMany?: PartyCreateManySubItemInputEnvelope
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
  }

  export type GeneralRateCreateNestedManyWithoutSubItemInput = {
    create?: XOR<GeneralRateCreateWithoutSubItemInput, GeneralRateUncheckedCreateWithoutSubItemInput> | GeneralRateCreateWithoutSubItemInput[] | GeneralRateUncheckedCreateWithoutSubItemInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutSubItemInput | GeneralRateCreateOrConnectWithoutSubItemInput[]
    createMany?: GeneralRateCreateManySubItemInputEnvelope
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
  }

  export type PartyUncheckedCreateNestedManyWithoutSubItemInput = {
    create?: XOR<PartyCreateWithoutSubItemInput, PartyUncheckedCreateWithoutSubItemInput> | PartyCreateWithoutSubItemInput[] | PartyUncheckedCreateWithoutSubItemInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutSubItemInput | PartyCreateOrConnectWithoutSubItemInput[]
    createMany?: PartyCreateManySubItemInputEnvelope
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
  }

  export type GeneralRateUncheckedCreateNestedManyWithoutSubItemInput = {
    create?: XOR<GeneralRateCreateWithoutSubItemInput, GeneralRateUncheckedCreateWithoutSubItemInput> | GeneralRateCreateWithoutSubItemInput[] | GeneralRateUncheckedCreateWithoutSubItemInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutSubItemInput | GeneralRateCreateOrConnectWithoutSubItemInput[]
    createMany?: GeneralRateCreateManySubItemInputEnvelope
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
  }

  export type ItemUpdateOneRequiredWithoutSubItemsNestedInput = {
    create?: XOR<ItemCreateWithoutSubItemsInput, ItemUncheckedCreateWithoutSubItemsInput>
    connectOrCreate?: ItemCreateOrConnectWithoutSubItemsInput
    upsert?: ItemUpsertWithoutSubItemsInput
    connect?: ItemWhereUniqueInput
    update?: XOR<XOR<ItemUpdateToOneWithWhereWithoutSubItemsInput, ItemUpdateWithoutSubItemsInput>, ItemUncheckedUpdateWithoutSubItemsInput>
  }

  export type PartyUpdateManyWithoutSubItemNestedInput = {
    create?: XOR<PartyCreateWithoutSubItemInput, PartyUncheckedCreateWithoutSubItemInput> | PartyCreateWithoutSubItemInput[] | PartyUncheckedCreateWithoutSubItemInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutSubItemInput | PartyCreateOrConnectWithoutSubItemInput[]
    upsert?: PartyUpsertWithWhereUniqueWithoutSubItemInput | PartyUpsertWithWhereUniqueWithoutSubItemInput[]
    createMany?: PartyCreateManySubItemInputEnvelope
    set?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    disconnect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    delete?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    update?: PartyUpdateWithWhereUniqueWithoutSubItemInput | PartyUpdateWithWhereUniqueWithoutSubItemInput[]
    updateMany?: PartyUpdateManyWithWhereWithoutSubItemInput | PartyUpdateManyWithWhereWithoutSubItemInput[]
    deleteMany?: PartyScalarWhereInput | PartyScalarWhereInput[]
  }

  export type GeneralRateUpdateManyWithoutSubItemNestedInput = {
    create?: XOR<GeneralRateCreateWithoutSubItemInput, GeneralRateUncheckedCreateWithoutSubItemInput> | GeneralRateCreateWithoutSubItemInput[] | GeneralRateUncheckedCreateWithoutSubItemInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutSubItemInput | GeneralRateCreateOrConnectWithoutSubItemInput[]
    upsert?: GeneralRateUpsertWithWhereUniqueWithoutSubItemInput | GeneralRateUpsertWithWhereUniqueWithoutSubItemInput[]
    createMany?: GeneralRateCreateManySubItemInputEnvelope
    set?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    disconnect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    delete?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    update?: GeneralRateUpdateWithWhereUniqueWithoutSubItemInput | GeneralRateUpdateWithWhereUniqueWithoutSubItemInput[]
    updateMany?: GeneralRateUpdateManyWithWhereWithoutSubItemInput | GeneralRateUpdateManyWithWhereWithoutSubItemInput[]
    deleteMany?: GeneralRateScalarWhereInput | GeneralRateScalarWhereInput[]
  }

  export type PartyUncheckedUpdateManyWithoutSubItemNestedInput = {
    create?: XOR<PartyCreateWithoutSubItemInput, PartyUncheckedCreateWithoutSubItemInput> | PartyCreateWithoutSubItemInput[] | PartyUncheckedCreateWithoutSubItemInput[]
    connectOrCreate?: PartyCreateOrConnectWithoutSubItemInput | PartyCreateOrConnectWithoutSubItemInput[]
    upsert?: PartyUpsertWithWhereUniqueWithoutSubItemInput | PartyUpsertWithWhereUniqueWithoutSubItemInput[]
    createMany?: PartyCreateManySubItemInputEnvelope
    set?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    disconnect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    delete?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    connect?: PartyWhereUniqueInput | PartyWhereUniqueInput[]
    update?: PartyUpdateWithWhereUniqueWithoutSubItemInput | PartyUpdateWithWhereUniqueWithoutSubItemInput[]
    updateMany?: PartyUpdateManyWithWhereWithoutSubItemInput | PartyUpdateManyWithWhereWithoutSubItemInput[]
    deleteMany?: PartyScalarWhereInput | PartyScalarWhereInput[]
  }

  export type GeneralRateUncheckedUpdateManyWithoutSubItemNestedInput = {
    create?: XOR<GeneralRateCreateWithoutSubItemInput, GeneralRateUncheckedCreateWithoutSubItemInput> | GeneralRateCreateWithoutSubItemInput[] | GeneralRateUncheckedCreateWithoutSubItemInput[]
    connectOrCreate?: GeneralRateCreateOrConnectWithoutSubItemInput | GeneralRateCreateOrConnectWithoutSubItemInput[]
    upsert?: GeneralRateUpsertWithWhereUniqueWithoutSubItemInput | GeneralRateUpsertWithWhereUniqueWithoutSubItemInput[]
    createMany?: GeneralRateCreateManySubItemInputEnvelope
    set?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    disconnect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    delete?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    connect?: GeneralRateWhereUniqueInput | GeneralRateWhereUniqueInput[]
    update?: GeneralRateUpdateWithWhereUniqueWithoutSubItemInput | GeneralRateUpdateWithWhereUniqueWithoutSubItemInput[]
    updateMany?: GeneralRateUpdateManyWithWhereWithoutSubItemInput | GeneralRateUpdateManyWithWhereWithoutSubItemInput[]
    deleteMany?: GeneralRateScalarWhereInput | GeneralRateScalarWhereInput[]
  }

  export type CityCreateNestedOneWithoutGeneralRatesInput = {
    create?: XOR<CityCreateWithoutGeneralRatesInput, CityUncheckedCreateWithoutGeneralRatesInput>
    connectOrCreate?: CityCreateOrConnectWithoutGeneralRatesInput
    connect?: CityWhereUniqueInput
  }

  export type ItemCreateNestedOneWithoutGeneralRatesInput = {
    create?: XOR<ItemCreateWithoutGeneralRatesInput, ItemUncheckedCreateWithoutGeneralRatesInput>
    connectOrCreate?: ItemCreateOrConnectWithoutGeneralRatesInput
    connect?: ItemWhereUniqueInput
  }

  export type SubItemCreateNestedOneWithoutGeneralRatesInput = {
    create?: XOR<SubItemCreateWithoutGeneralRatesInput, SubItemUncheckedCreateWithoutGeneralRatesInput>
    connectOrCreate?: SubItemCreateOrConnectWithoutGeneralRatesInput
    connect?: SubItemWhereUniqueInput
  }

  export type CityUpdateOneRequiredWithoutGeneralRatesNestedInput = {
    create?: XOR<CityCreateWithoutGeneralRatesInput, CityUncheckedCreateWithoutGeneralRatesInput>
    connectOrCreate?: CityCreateOrConnectWithoutGeneralRatesInput
    upsert?: CityUpsertWithoutGeneralRatesInput
    connect?: CityWhereUniqueInput
    update?: XOR<XOR<CityUpdateToOneWithWhereWithoutGeneralRatesInput, CityUpdateWithoutGeneralRatesInput>, CityUncheckedUpdateWithoutGeneralRatesInput>
  }

  export type ItemUpdateOneRequiredWithoutGeneralRatesNestedInput = {
    create?: XOR<ItemCreateWithoutGeneralRatesInput, ItemUncheckedCreateWithoutGeneralRatesInput>
    connectOrCreate?: ItemCreateOrConnectWithoutGeneralRatesInput
    upsert?: ItemUpsertWithoutGeneralRatesInput
    connect?: ItemWhereUniqueInput
    update?: XOR<XOR<ItemUpdateToOneWithWhereWithoutGeneralRatesInput, ItemUpdateWithoutGeneralRatesInput>, ItemUncheckedUpdateWithoutGeneralRatesInput>
  }

  export type SubItemUpdateOneWithoutGeneralRatesNestedInput = {
    create?: XOR<SubItemCreateWithoutGeneralRatesInput, SubItemUncheckedCreateWithoutGeneralRatesInput>
    connectOrCreate?: SubItemCreateOrConnectWithoutGeneralRatesInput
    upsert?: SubItemUpsertWithoutGeneralRatesInput
    disconnect?: SubItemWhereInput | boolean
    delete?: SubItemWhereInput | boolean
    connect?: SubItemWhereUniqueInput
    update?: XOR<XOR<SubItemUpdateToOneWithWhereWithoutGeneralRatesInput, SubItemUpdateWithoutGeneralRatesInput>, SubItemUncheckedUpdateWithoutGeneralRatesInput>
  }

  export type ItemCreateNestedOneWithoutRateHistoryInput = {
    create?: XOR<ItemCreateWithoutRateHistoryInput, ItemUncheckedCreateWithoutRateHistoryInput>
    connectOrCreate?: ItemCreateOrConnectWithoutRateHistoryInput
    connect?: ItemWhereUniqueInput
  }

  export type ItemUpdateOneRequiredWithoutRateHistoryNestedInput = {
    create?: XOR<ItemCreateWithoutRateHistoryInput, ItemUncheckedCreateWithoutRateHistoryInput>
    connectOrCreate?: ItemCreateOrConnectWithoutRateHistoryInput
    upsert?: ItemUpsertWithoutRateHistoryInput
    connect?: ItemWhereUniqueInput
    update?: XOR<XOR<ItemUpdateToOneWithWhereWithoutRateHistoryInput, ItemUpdateWithoutRateHistoryInput>, ItemUncheckedUpdateWithoutRateHistoryInput>
  }

  export type CityCreateNestedOneWithoutVouchersInput = {
    create?: XOR<CityCreateWithoutVouchersInput, CityUncheckedCreateWithoutVouchersInput>
    connectOrCreate?: CityCreateOrConnectWithoutVouchersInput
    connect?: CityWhereUniqueInput
  }

  export type BiltyCreateNestedManyWithoutVoucherInput = {
    create?: XOR<BiltyCreateWithoutVoucherInput, BiltyUncheckedCreateWithoutVoucherInput> | BiltyCreateWithoutVoucherInput[] | BiltyUncheckedCreateWithoutVoucherInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutVoucherInput | BiltyCreateOrConnectWithoutVoucherInput[]
    createMany?: BiltyCreateManyVoucherInputEnvelope
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
  }

  export type CashRecoveryCreateNestedOneWithoutVoucherInput = {
    create?: XOR<CashRecoveryCreateWithoutVoucherInput, CashRecoveryUncheckedCreateWithoutVoucherInput>
    connectOrCreate?: CashRecoveryCreateOrConnectWithoutVoucherInput
    connect?: CashRecoveryWhereUniqueInput
  }

  export type BiltyUncheckedCreateNestedManyWithoutVoucherInput = {
    create?: XOR<BiltyCreateWithoutVoucherInput, BiltyUncheckedCreateWithoutVoucherInput> | BiltyCreateWithoutVoucherInput[] | BiltyUncheckedCreateWithoutVoucherInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutVoucherInput | BiltyCreateOrConnectWithoutVoucherInput[]
    createMany?: BiltyCreateManyVoucherInputEnvelope
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
  }

  export type CashRecoveryUncheckedCreateNestedOneWithoutVoucherInput = {
    create?: XOR<CashRecoveryCreateWithoutVoucherInput, CashRecoveryUncheckedCreateWithoutVoucherInput>
    connectOrCreate?: CashRecoveryCreateOrConnectWithoutVoucherInput
    connect?: CashRecoveryWhereUniqueInput
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type CityUpdateOneRequiredWithoutVouchersNestedInput = {
    create?: XOR<CityCreateWithoutVouchersInput, CityUncheckedCreateWithoutVouchersInput>
    connectOrCreate?: CityCreateOrConnectWithoutVouchersInput
    upsert?: CityUpsertWithoutVouchersInput
    connect?: CityWhereUniqueInput
    update?: XOR<XOR<CityUpdateToOneWithWhereWithoutVouchersInput, CityUpdateWithoutVouchersInput>, CityUncheckedUpdateWithoutVouchersInput>
  }

  export type BiltyUpdateManyWithoutVoucherNestedInput = {
    create?: XOR<BiltyCreateWithoutVoucherInput, BiltyUncheckedCreateWithoutVoucherInput> | BiltyCreateWithoutVoucherInput[] | BiltyUncheckedCreateWithoutVoucherInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutVoucherInput | BiltyCreateOrConnectWithoutVoucherInput[]
    upsert?: BiltyUpsertWithWhereUniqueWithoutVoucherInput | BiltyUpsertWithWhereUniqueWithoutVoucherInput[]
    createMany?: BiltyCreateManyVoucherInputEnvelope
    set?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    disconnect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    delete?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    update?: BiltyUpdateWithWhereUniqueWithoutVoucherInput | BiltyUpdateWithWhereUniqueWithoutVoucherInput[]
    updateMany?: BiltyUpdateManyWithWhereWithoutVoucherInput | BiltyUpdateManyWithWhereWithoutVoucherInput[]
    deleteMany?: BiltyScalarWhereInput | BiltyScalarWhereInput[]
  }

  export type CashRecoveryUpdateOneWithoutVoucherNestedInput = {
    create?: XOR<CashRecoveryCreateWithoutVoucherInput, CashRecoveryUncheckedCreateWithoutVoucherInput>
    connectOrCreate?: CashRecoveryCreateOrConnectWithoutVoucherInput
    upsert?: CashRecoveryUpsertWithoutVoucherInput
    disconnect?: CashRecoveryWhereInput | boolean
    delete?: CashRecoveryWhereInput | boolean
    connect?: CashRecoveryWhereUniqueInput
    update?: XOR<XOR<CashRecoveryUpdateToOneWithWhereWithoutVoucherInput, CashRecoveryUpdateWithoutVoucherInput>, CashRecoveryUncheckedUpdateWithoutVoucherInput>
  }

  export type BiltyUncheckedUpdateManyWithoutVoucherNestedInput = {
    create?: XOR<BiltyCreateWithoutVoucherInput, BiltyUncheckedCreateWithoutVoucherInput> | BiltyCreateWithoutVoucherInput[] | BiltyUncheckedCreateWithoutVoucherInput[]
    connectOrCreate?: BiltyCreateOrConnectWithoutVoucherInput | BiltyCreateOrConnectWithoutVoucherInput[]
    upsert?: BiltyUpsertWithWhereUniqueWithoutVoucherInput | BiltyUpsertWithWhereUniqueWithoutVoucherInput[]
    createMany?: BiltyCreateManyVoucherInputEnvelope
    set?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    disconnect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    delete?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    connect?: BiltyWhereUniqueInput | BiltyWhereUniqueInput[]
    update?: BiltyUpdateWithWhereUniqueWithoutVoucherInput | BiltyUpdateWithWhereUniqueWithoutVoucherInput[]
    updateMany?: BiltyUpdateManyWithWhereWithoutVoucherInput | BiltyUpdateManyWithWhereWithoutVoucherInput[]
    deleteMany?: BiltyScalarWhereInput | BiltyScalarWhereInput[]
  }

  export type CashRecoveryUncheckedUpdateOneWithoutVoucherNestedInput = {
    create?: XOR<CashRecoveryCreateWithoutVoucherInput, CashRecoveryUncheckedCreateWithoutVoucherInput>
    connectOrCreate?: CashRecoveryCreateOrConnectWithoutVoucherInput
    upsert?: CashRecoveryUpsertWithoutVoucherInput
    disconnect?: CashRecoveryWhereInput | boolean
    delete?: CashRecoveryWhereInput | boolean
    connect?: CashRecoveryWhereUniqueInput
    update?: XOR<XOR<CashRecoveryUpdateToOneWithWhereWithoutVoucherInput, CashRecoveryUpdateWithoutVoucherInput>, CashRecoveryUncheckedUpdateWithoutVoucherInput>
  }

  export type VoucherCreateNestedOneWithoutBiltiesInput = {
    create?: XOR<VoucherCreateWithoutBiltiesInput, VoucherUncheckedCreateWithoutBiltiesInput>
    connectOrCreate?: VoucherCreateOrConnectWithoutBiltiesInput
    connect?: VoucherWhereUniqueInput
  }

  export type CityCreateNestedOneWithoutBiltiesInput = {
    create?: XOR<CityCreateWithoutBiltiesInput, CityUncheckedCreateWithoutBiltiesInput>
    connectOrCreate?: CityCreateOrConnectWithoutBiltiesInput
    connect?: CityWhereUniqueInput
  }

  export type PartyCreateNestedOneWithoutBiltiesInput = {
    create?: XOR<PartyCreateWithoutBiltiesInput, PartyUncheckedCreateWithoutBiltiesInput>
    connectOrCreate?: PartyCreateOrConnectWithoutBiltiesInput
    connect?: PartyWhereUniqueInput
  }

  export type ItemCreateNestedOneWithoutBiltiesInput = {
    create?: XOR<ItemCreateWithoutBiltiesInput, ItemUncheckedCreateWithoutBiltiesInput>
    connectOrCreate?: ItemCreateOrConnectWithoutBiltiesInput
    connect?: ItemWhereUniqueInput
  }

  export type VoucherUpdateOneWithoutBiltiesNestedInput = {
    create?: XOR<VoucherCreateWithoutBiltiesInput, VoucherUncheckedCreateWithoutBiltiesInput>
    connectOrCreate?: VoucherCreateOrConnectWithoutBiltiesInput
    upsert?: VoucherUpsertWithoutBiltiesInput
    disconnect?: VoucherWhereInput | boolean
    delete?: VoucherWhereInput | boolean
    connect?: VoucherWhereUniqueInput
    update?: XOR<XOR<VoucherUpdateToOneWithWhereWithoutBiltiesInput, VoucherUpdateWithoutBiltiesInput>, VoucherUncheckedUpdateWithoutBiltiesInput>
  }

  export type CityUpdateOneRequiredWithoutBiltiesNestedInput = {
    create?: XOR<CityCreateWithoutBiltiesInput, CityUncheckedCreateWithoutBiltiesInput>
    connectOrCreate?: CityCreateOrConnectWithoutBiltiesInput
    upsert?: CityUpsertWithoutBiltiesInput
    connect?: CityWhereUniqueInput
    update?: XOR<XOR<CityUpdateToOneWithWhereWithoutBiltiesInput, CityUpdateWithoutBiltiesInput>, CityUncheckedUpdateWithoutBiltiesInput>
  }

  export type PartyUpdateOneRequiredWithoutBiltiesNestedInput = {
    create?: XOR<PartyCreateWithoutBiltiesInput, PartyUncheckedCreateWithoutBiltiesInput>
    connectOrCreate?: PartyCreateOrConnectWithoutBiltiesInput
    upsert?: PartyUpsertWithoutBiltiesInput
    connect?: PartyWhereUniqueInput
    update?: XOR<XOR<PartyUpdateToOneWithWhereWithoutBiltiesInput, PartyUpdateWithoutBiltiesInput>, PartyUncheckedUpdateWithoutBiltiesInput>
  }

  export type ItemUpdateOneRequiredWithoutBiltiesNestedInput = {
    create?: XOR<ItemCreateWithoutBiltiesInput, ItemUncheckedCreateWithoutBiltiesInput>
    connectOrCreate?: ItemCreateOrConnectWithoutBiltiesInput
    upsert?: ItemUpsertWithoutBiltiesInput
    connect?: ItemWhereUniqueInput
    update?: XOR<XOR<ItemUpdateToOneWithWhereWithoutBiltiesInput, ItemUpdateWithoutBiltiesInput>, ItemUncheckedUpdateWithoutBiltiesInput>
  }

  export type VoucherCreateNestedOneWithoutCashRecoveryInput = {
    create?: XOR<VoucherCreateWithoutCashRecoveryInput, VoucherUncheckedCreateWithoutCashRecoveryInput>
    connectOrCreate?: VoucherCreateOrConnectWithoutCashRecoveryInput
    connect?: VoucherWhereUniqueInput
  }

  export type CashPaymentCreateNestedManyWithoutRecoveryInput = {
    create?: XOR<CashPaymentCreateWithoutRecoveryInput, CashPaymentUncheckedCreateWithoutRecoveryInput> | CashPaymentCreateWithoutRecoveryInput[] | CashPaymentUncheckedCreateWithoutRecoveryInput[]
    connectOrCreate?: CashPaymentCreateOrConnectWithoutRecoveryInput | CashPaymentCreateOrConnectWithoutRecoveryInput[]
    createMany?: CashPaymentCreateManyRecoveryInputEnvelope
    connect?: CashPaymentWhereUniqueInput | CashPaymentWhereUniqueInput[]
  }

  export type CashPaymentUncheckedCreateNestedManyWithoutRecoveryInput = {
    create?: XOR<CashPaymentCreateWithoutRecoveryInput, CashPaymentUncheckedCreateWithoutRecoveryInput> | CashPaymentCreateWithoutRecoveryInput[] | CashPaymentUncheckedCreateWithoutRecoveryInput[]
    connectOrCreate?: CashPaymentCreateOrConnectWithoutRecoveryInput | CashPaymentCreateOrConnectWithoutRecoveryInput[]
    createMany?: CashPaymentCreateManyRecoveryInputEnvelope
    connect?: CashPaymentWhereUniqueInput | CashPaymentWhereUniqueInput[]
  }

  export type VoucherUpdateOneRequiredWithoutCashRecoveryNestedInput = {
    create?: XOR<VoucherCreateWithoutCashRecoveryInput, VoucherUncheckedCreateWithoutCashRecoveryInput>
    connectOrCreate?: VoucherCreateOrConnectWithoutCashRecoveryInput
    upsert?: VoucherUpsertWithoutCashRecoveryInput
    connect?: VoucherWhereUniqueInput
    update?: XOR<XOR<VoucherUpdateToOneWithWhereWithoutCashRecoveryInput, VoucherUpdateWithoutCashRecoveryInput>, VoucherUncheckedUpdateWithoutCashRecoveryInput>
  }

  export type CashPaymentUpdateManyWithoutRecoveryNestedInput = {
    create?: XOR<CashPaymentCreateWithoutRecoveryInput, CashPaymentUncheckedCreateWithoutRecoveryInput> | CashPaymentCreateWithoutRecoveryInput[] | CashPaymentUncheckedCreateWithoutRecoveryInput[]
    connectOrCreate?: CashPaymentCreateOrConnectWithoutRecoveryInput | CashPaymentCreateOrConnectWithoutRecoveryInput[]
    upsert?: CashPaymentUpsertWithWhereUniqueWithoutRecoveryInput | CashPaymentUpsertWithWhereUniqueWithoutRecoveryInput[]
    createMany?: CashPaymentCreateManyRecoveryInputEnvelope
    set?: CashPaymentWhereUniqueInput | CashPaymentWhereUniqueInput[]
    disconnect?: CashPaymentWhereUniqueInput | CashPaymentWhereUniqueInput[]
    delete?: CashPaymentWhereUniqueInput | CashPaymentWhereUniqueInput[]
    connect?: CashPaymentWhereUniqueInput | CashPaymentWhereUniqueInput[]
    update?: CashPaymentUpdateWithWhereUniqueWithoutRecoveryInput | CashPaymentUpdateWithWhereUniqueWithoutRecoveryInput[]
    updateMany?: CashPaymentUpdateManyWithWhereWithoutRecoveryInput | CashPaymentUpdateManyWithWhereWithoutRecoveryInput[]
    deleteMany?: CashPaymentScalarWhereInput | CashPaymentScalarWhereInput[]
  }

  export type CashPaymentUncheckedUpdateManyWithoutRecoveryNestedInput = {
    create?: XOR<CashPaymentCreateWithoutRecoveryInput, CashPaymentUncheckedCreateWithoutRecoveryInput> | CashPaymentCreateWithoutRecoveryInput[] | CashPaymentUncheckedCreateWithoutRecoveryInput[]
    connectOrCreate?: CashPaymentCreateOrConnectWithoutRecoveryInput | CashPaymentCreateOrConnectWithoutRecoveryInput[]
    upsert?: CashPaymentUpsertWithWhereUniqueWithoutRecoveryInput | CashPaymentUpsertWithWhereUniqueWithoutRecoveryInput[]
    createMany?: CashPaymentCreateManyRecoveryInputEnvelope
    set?: CashPaymentWhereUniqueInput | CashPaymentWhereUniqueInput[]
    disconnect?: CashPaymentWhereUniqueInput | CashPaymentWhereUniqueInput[]
    delete?: CashPaymentWhereUniqueInput | CashPaymentWhereUniqueInput[]
    connect?: CashPaymentWhereUniqueInput | CashPaymentWhereUniqueInput[]
    update?: CashPaymentUpdateWithWhereUniqueWithoutRecoveryInput | CashPaymentUpdateWithWhereUniqueWithoutRecoveryInput[]
    updateMany?: CashPaymentUpdateManyWithWhereWithoutRecoveryInput | CashPaymentUpdateManyWithWhereWithoutRecoveryInput[]
    deleteMany?: CashPaymentScalarWhereInput | CashPaymentScalarWhereInput[]
  }

  export type CashRecoveryCreateNestedOneWithoutPaymentsInput = {
    create?: XOR<CashRecoveryCreateWithoutPaymentsInput, CashRecoveryUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: CashRecoveryCreateOrConnectWithoutPaymentsInput
    connect?: CashRecoveryWhereUniqueInput
  }

  export type CashRecoveryUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: XOR<CashRecoveryCreateWithoutPaymentsInput, CashRecoveryUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: CashRecoveryCreateOrConnectWithoutPaymentsInput
    upsert?: CashRecoveryUpsertWithoutPaymentsInput
    connect?: CashRecoveryWhereUniqueInput
    update?: XOR<XOR<CashRecoveryUpdateToOneWithWhereWithoutPaymentsInput, CashRecoveryUpdateWithoutPaymentsInput>, CashRecoveryUncheckedUpdateWithoutPaymentsInput>
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type GeneralRateCreateWithoutCityInput = {
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
    item: ItemCreateNestedOneWithoutGeneralRatesInput
    subItem?: SubItemCreateNestedOneWithoutGeneralRatesInput
  }

  export type GeneralRateUncheckedCreateWithoutCityInput = {
    id?: number
    itemId: number
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
    subItemId?: number | null
  }

  export type GeneralRateCreateOrConnectWithoutCityInput = {
    where: GeneralRateWhereUniqueInput
    create: XOR<GeneralRateCreateWithoutCityInput, GeneralRateUncheckedCreateWithoutCityInput>
  }

  export type GeneralRateCreateManyCityInputEnvelope = {
    data: GeneralRateCreateManyCityInput | GeneralRateCreateManyCityInput[]
  }

  export type VoucherCreateWithoutCityInput = {
    voucherDate?: Date | string
    vehicleNumber: string
    driverName?: string | null
    status?: string
    isPaid?: boolean
    totalRent?: number
    totalLabor?: number
    totalBiltyCharges?: number
    totalTt?: number
    totalAdvance?: number
    totalCommission?: number
    deliveryCharges?: number
    laborTip?: number
    vehicleRent?: number
    grandTotal?: number
    cancelReason?: string | null
    dayClosedAt?: Date | string | null
    createdAt?: Date | string
    bilties?: BiltyCreateNestedManyWithoutVoucherInput
    cashRecovery?: CashRecoveryCreateNestedOneWithoutVoucherInput
  }

  export type VoucherUncheckedCreateWithoutCityInput = {
    id?: number
    voucherDate?: Date | string
    vehicleNumber: string
    driverName?: string | null
    status?: string
    isPaid?: boolean
    totalRent?: number
    totalLabor?: number
    totalBiltyCharges?: number
    totalTt?: number
    totalAdvance?: number
    totalCommission?: number
    deliveryCharges?: number
    laborTip?: number
    vehicleRent?: number
    grandTotal?: number
    cancelReason?: string | null
    dayClosedAt?: Date | string | null
    createdAt?: Date | string
    bilties?: BiltyUncheckedCreateNestedManyWithoutVoucherInput
    cashRecovery?: CashRecoveryUncheckedCreateNestedOneWithoutVoucherInput
  }

  export type VoucherCreateOrConnectWithoutCityInput = {
    where: VoucherWhereUniqueInput
    create: XOR<VoucherCreateWithoutCityInput, VoucherUncheckedCreateWithoutCityInput>
  }

  export type VoucherCreateManyCityInputEnvelope = {
    data: VoucherCreateManyCityInput | VoucherCreateManyCityInput[]
  }

  export type BiltyCreateWithoutCityInput = {
    biltyNumber: string
    biltyDate?: Date | string
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
    voucher?: VoucherCreateNestedOneWithoutBiltiesInput
    party: PartyCreateNestedOneWithoutBiltiesInput
    item: ItemCreateNestedOneWithoutBiltiesInput
  }

  export type BiltyUncheckedCreateWithoutCityInput = {
    id?: number
    biltyNumber: string
    biltyDate?: Date | string
    voucherId?: number | null
    partyId: number
    itemId: number
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
  }

  export type BiltyCreateOrConnectWithoutCityInput = {
    where: BiltyWhereUniqueInput
    create: XOR<BiltyCreateWithoutCityInput, BiltyUncheckedCreateWithoutCityInput>
  }

  export type BiltyCreateManyCityInputEnvelope = {
    data: BiltyCreateManyCityInput | BiltyCreateManyCityInput[]
  }

  export type PartyCreateWithoutCityInput = {
    name: string
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    item?: ItemCreateNestedOneWithoutPartiesInput
    subItem?: SubItemCreateNestedOneWithoutPartiesInput
    bilties?: BiltyCreateNestedManyWithoutPartyInput
  }

  export type PartyUncheckedCreateWithoutCityInput = {
    id?: number
    name: string
    itemId?: number | null
    subItemId?: number | null
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    bilties?: BiltyUncheckedCreateNestedManyWithoutPartyInput
  }

  export type PartyCreateOrConnectWithoutCityInput = {
    where: PartyWhereUniqueInput
    create: XOR<PartyCreateWithoutCityInput, PartyUncheckedCreateWithoutCityInput>
  }

  export type PartyCreateManyCityInputEnvelope = {
    data: PartyCreateManyCityInput | PartyCreateManyCityInput[]
  }

  export type GeneralRateUpsertWithWhereUniqueWithoutCityInput = {
    where: GeneralRateWhereUniqueInput
    update: XOR<GeneralRateUpdateWithoutCityInput, GeneralRateUncheckedUpdateWithoutCityInput>
    create: XOR<GeneralRateCreateWithoutCityInput, GeneralRateUncheckedCreateWithoutCityInput>
  }

  export type GeneralRateUpdateWithWhereUniqueWithoutCityInput = {
    where: GeneralRateWhereUniqueInput
    data: XOR<GeneralRateUpdateWithoutCityInput, GeneralRateUncheckedUpdateWithoutCityInput>
  }

  export type GeneralRateUpdateManyWithWhereWithoutCityInput = {
    where: GeneralRateScalarWhereInput
    data: XOR<GeneralRateUpdateManyMutationInput, GeneralRateUncheckedUpdateManyWithoutCityInput>
  }

  export type GeneralRateScalarWhereInput = {
    AND?: GeneralRateScalarWhereInput | GeneralRateScalarWhereInput[]
    OR?: GeneralRateScalarWhereInput[]
    NOT?: GeneralRateScalarWhereInput | GeneralRateScalarWhereInput[]
    id?: IntFilter<"GeneralRate"> | number
    cityId?: IntFilter<"GeneralRate"> | number
    itemId?: IntFilter<"GeneralRate"> | number
    rentRate?: IntFilter<"GeneralRate"> | number
    laborRate?: IntFilter<"GeneralRate"> | number
    biltyCharges?: IntFilter<"GeneralRate"> | number
    tt?: IntFilter<"GeneralRate"> | number
    subItemId?: IntNullableFilter<"GeneralRate"> | number | null
  }

  export type VoucherUpsertWithWhereUniqueWithoutCityInput = {
    where: VoucherWhereUniqueInput
    update: XOR<VoucherUpdateWithoutCityInput, VoucherUncheckedUpdateWithoutCityInput>
    create: XOR<VoucherCreateWithoutCityInput, VoucherUncheckedCreateWithoutCityInput>
  }

  export type VoucherUpdateWithWhereUniqueWithoutCityInput = {
    where: VoucherWhereUniqueInput
    data: XOR<VoucherUpdateWithoutCityInput, VoucherUncheckedUpdateWithoutCityInput>
  }

  export type VoucherUpdateManyWithWhereWithoutCityInput = {
    where: VoucherScalarWhereInput
    data: XOR<VoucherUpdateManyMutationInput, VoucherUncheckedUpdateManyWithoutCityInput>
  }

  export type VoucherScalarWhereInput = {
    AND?: VoucherScalarWhereInput | VoucherScalarWhereInput[]
    OR?: VoucherScalarWhereInput[]
    NOT?: VoucherScalarWhereInput | VoucherScalarWhereInput[]
    id?: IntFilter<"Voucher"> | number
    voucherDate?: DateTimeFilter<"Voucher"> | Date | string
    vehicleNumber?: StringFilter<"Voucher"> | string
    driverName?: StringNullableFilter<"Voucher"> | string | null
    cityId?: IntFilter<"Voucher"> | number
    status?: StringFilter<"Voucher"> | string
    isPaid?: BoolFilter<"Voucher"> | boolean
    totalRent?: IntFilter<"Voucher"> | number
    totalLabor?: IntFilter<"Voucher"> | number
    totalBiltyCharges?: IntFilter<"Voucher"> | number
    totalTt?: IntFilter<"Voucher"> | number
    totalAdvance?: IntFilter<"Voucher"> | number
    totalCommission?: IntFilter<"Voucher"> | number
    deliveryCharges?: IntFilter<"Voucher"> | number
    laborTip?: IntFilter<"Voucher"> | number
    vehicleRent?: IntFilter<"Voucher"> | number
    grandTotal?: IntFilter<"Voucher"> | number
    cancelReason?: StringNullableFilter<"Voucher"> | string | null
    dayClosedAt?: DateTimeNullableFilter<"Voucher"> | Date | string | null
    createdAt?: DateTimeFilter<"Voucher"> | Date | string
  }

  export type BiltyUpsertWithWhereUniqueWithoutCityInput = {
    where: BiltyWhereUniqueInput
    update: XOR<BiltyUpdateWithoutCityInput, BiltyUncheckedUpdateWithoutCityInput>
    create: XOR<BiltyCreateWithoutCityInput, BiltyUncheckedCreateWithoutCityInput>
  }

  export type BiltyUpdateWithWhereUniqueWithoutCityInput = {
    where: BiltyWhereUniqueInput
    data: XOR<BiltyUpdateWithoutCityInput, BiltyUncheckedUpdateWithoutCityInput>
  }

  export type BiltyUpdateManyWithWhereWithoutCityInput = {
    where: BiltyScalarWhereInput
    data: XOR<BiltyUpdateManyMutationInput, BiltyUncheckedUpdateManyWithoutCityInput>
  }

  export type BiltyScalarWhereInput = {
    AND?: BiltyScalarWhereInput | BiltyScalarWhereInput[]
    OR?: BiltyScalarWhereInput[]
    NOT?: BiltyScalarWhereInput | BiltyScalarWhereInput[]
    id?: IntFilter<"Bilty"> | number
    biltyNumber?: StringFilter<"Bilty"> | string
    biltyDate?: DateTimeFilter<"Bilty"> | Date | string
    voucherId?: IntNullableFilter<"Bilty"> | number | null
    cityId?: IntFilter<"Bilty"> | number
    partyId?: IntFilter<"Bilty"> | number
    itemId?: IntFilter<"Bilty"> | number
    subCity?: StringNullableFilter<"Bilty"> | string | null
    senderName?: StringNullableFilter<"Bilty"> | string | null
    quantity?: IntFilter<"Bilty"> | number
    weightQty?: IntFilter<"Bilty"> | number
    rent?: IntFilter<"Bilty"> | number
    labor?: IntFilter<"Bilty"> | number
    biltyCharges?: IntFilter<"Bilty"> | number
    tt?: IntFilter<"Bilty"> | number
    advance?: IntFilter<"Bilty"> | number
    commission?: IntFilter<"Bilty"> | number
    isFree?: BoolFilter<"Bilty"> | boolean
    isPaid?: BoolFilter<"Bilty"> | boolean
    status?: StringFilter<"Bilty"> | string
    cancelReason?: StringNullableFilter<"Bilty"> | string | null
    createdAt?: DateTimeFilter<"Bilty"> | Date | string
  }

  export type PartyUpsertWithWhereUniqueWithoutCityInput = {
    where: PartyWhereUniqueInput
    update: XOR<PartyUpdateWithoutCityInput, PartyUncheckedUpdateWithoutCityInput>
    create: XOR<PartyCreateWithoutCityInput, PartyUncheckedCreateWithoutCityInput>
  }

  export type PartyUpdateWithWhereUniqueWithoutCityInput = {
    where: PartyWhereUniqueInput
    data: XOR<PartyUpdateWithoutCityInput, PartyUncheckedUpdateWithoutCityInput>
  }

  export type PartyUpdateManyWithWhereWithoutCityInput = {
    where: PartyScalarWhereInput
    data: XOR<PartyUpdateManyMutationInput, PartyUncheckedUpdateManyWithoutCityInput>
  }

  export type PartyScalarWhereInput = {
    AND?: PartyScalarWhereInput | PartyScalarWhereInput[]
    OR?: PartyScalarWhereInput[]
    NOT?: PartyScalarWhereInput | PartyScalarWhereInput[]
    id?: IntFilter<"Party"> | number
    name?: StringFilter<"Party"> | string
    cityId?: IntFilter<"Party"> | number
    itemId?: IntNullableFilter<"Party"> | number | null
    subItemId?: IntNullableFilter<"Party"> | number | null
    rent?: IntFilter<"Party"> | number
    labor?: IntFilter<"Party"> | number
    biltyCharges?: IntFilter<"Party"> | number
    tt?: IntFilter<"Party"> | number
    partyType?: StringFilter<"Party"> | string
    ttEnabled?: BoolFilter<"Party"> | boolean
    createdAt?: DateTimeFilter<"Party"> | Date | string
    updatedAt?: DateTimeFilter<"Party"> | Date | string
  }

  export type CityCreateWithoutPartiesInput = {
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateCreateNestedManyWithoutCityInput
    vouchers?: VoucherCreateNestedManyWithoutCityInput
    bilties?: BiltyCreateNestedManyWithoutCityInput
  }

  export type CityUncheckedCreateWithoutPartiesInput = {
    id?: number
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutCityInput
    vouchers?: VoucherUncheckedCreateNestedManyWithoutCityInput
    bilties?: BiltyUncheckedCreateNestedManyWithoutCityInput
  }

  export type CityCreateOrConnectWithoutPartiesInput = {
    where: CityWhereUniqueInput
    create: XOR<CityCreateWithoutPartiesInput, CityUncheckedCreateWithoutPartiesInput>
  }

  export type ItemCreateWithoutPartiesInput = {
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateCreateNestedManyWithoutItemInput
    bilties?: BiltyCreateNestedManyWithoutItemInput
    rateHistory?: RateHistoryCreateNestedManyWithoutItemInput
    subItems?: SubItemCreateNestedManyWithoutItemInput
  }

  export type ItemUncheckedCreateWithoutPartiesInput = {
    id?: number
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutItemInput
    bilties?: BiltyUncheckedCreateNestedManyWithoutItemInput
    rateHistory?: RateHistoryUncheckedCreateNestedManyWithoutItemInput
    subItems?: SubItemUncheckedCreateNestedManyWithoutItemInput
  }

  export type ItemCreateOrConnectWithoutPartiesInput = {
    where: ItemWhereUniqueInput
    create: XOR<ItemCreateWithoutPartiesInput, ItemUncheckedCreateWithoutPartiesInput>
  }

  export type SubItemCreateWithoutPartiesInput = {
    name: string
    isActive?: boolean
    createdAt?: Date | string
    item: ItemCreateNestedOneWithoutSubItemsInput
    generalRates?: GeneralRateCreateNestedManyWithoutSubItemInput
  }

  export type SubItemUncheckedCreateWithoutPartiesInput = {
    id?: number
    name: string
    itemId: number
    isActive?: boolean
    createdAt?: Date | string
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutSubItemInput
  }

  export type SubItemCreateOrConnectWithoutPartiesInput = {
    where: SubItemWhereUniqueInput
    create: XOR<SubItemCreateWithoutPartiesInput, SubItemUncheckedCreateWithoutPartiesInput>
  }

  export type BiltyCreateWithoutPartyInput = {
    biltyNumber: string
    biltyDate?: Date | string
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
    voucher?: VoucherCreateNestedOneWithoutBiltiesInput
    city: CityCreateNestedOneWithoutBiltiesInput
    item: ItemCreateNestedOneWithoutBiltiesInput
  }

  export type BiltyUncheckedCreateWithoutPartyInput = {
    id?: number
    biltyNumber: string
    biltyDate?: Date | string
    voucherId?: number | null
    cityId: number
    itemId: number
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
  }

  export type BiltyCreateOrConnectWithoutPartyInput = {
    where: BiltyWhereUniqueInput
    create: XOR<BiltyCreateWithoutPartyInput, BiltyUncheckedCreateWithoutPartyInput>
  }

  export type BiltyCreateManyPartyInputEnvelope = {
    data: BiltyCreateManyPartyInput | BiltyCreateManyPartyInput[]
  }

  export type CityUpsertWithoutPartiesInput = {
    update: XOR<CityUpdateWithoutPartiesInput, CityUncheckedUpdateWithoutPartiesInput>
    create: XOR<CityCreateWithoutPartiesInput, CityUncheckedCreateWithoutPartiesInput>
    where?: CityWhereInput
  }

  export type CityUpdateToOneWithWhereWithoutPartiesInput = {
    where?: CityWhereInput
    data: XOR<CityUpdateWithoutPartiesInput, CityUncheckedUpdateWithoutPartiesInput>
  }

  export type CityUpdateWithoutPartiesInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUpdateManyWithoutCityNestedInput
    vouchers?: VoucherUpdateManyWithoutCityNestedInput
    bilties?: BiltyUpdateManyWithoutCityNestedInput
  }

  export type CityUncheckedUpdateWithoutPartiesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUncheckedUpdateManyWithoutCityNestedInput
    vouchers?: VoucherUncheckedUpdateManyWithoutCityNestedInput
    bilties?: BiltyUncheckedUpdateManyWithoutCityNestedInput
  }

  export type ItemUpsertWithoutPartiesInput = {
    update: XOR<ItemUpdateWithoutPartiesInput, ItemUncheckedUpdateWithoutPartiesInput>
    create: XOR<ItemCreateWithoutPartiesInput, ItemUncheckedCreateWithoutPartiesInput>
    where?: ItemWhereInput
  }

  export type ItemUpdateToOneWithWhereWithoutPartiesInput = {
    where?: ItemWhereInput
    data: XOR<ItemUpdateWithoutPartiesInput, ItemUncheckedUpdateWithoutPartiesInput>
  }

  export type ItemUpdateWithoutPartiesInput = {
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUpdateManyWithoutItemNestedInput
    bilties?: BiltyUpdateManyWithoutItemNestedInput
    rateHistory?: RateHistoryUpdateManyWithoutItemNestedInput
    subItems?: SubItemUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateWithoutPartiesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUncheckedUpdateManyWithoutItemNestedInput
    bilties?: BiltyUncheckedUpdateManyWithoutItemNestedInput
    rateHistory?: RateHistoryUncheckedUpdateManyWithoutItemNestedInput
    subItems?: SubItemUncheckedUpdateManyWithoutItemNestedInput
  }

  export type SubItemUpsertWithoutPartiesInput = {
    update: XOR<SubItemUpdateWithoutPartiesInput, SubItemUncheckedUpdateWithoutPartiesInput>
    create: XOR<SubItemCreateWithoutPartiesInput, SubItemUncheckedCreateWithoutPartiesInput>
    where?: SubItemWhereInput
  }

  export type SubItemUpdateToOneWithWhereWithoutPartiesInput = {
    where?: SubItemWhereInput
    data: XOR<SubItemUpdateWithoutPartiesInput, SubItemUncheckedUpdateWithoutPartiesInput>
  }

  export type SubItemUpdateWithoutPartiesInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    item?: ItemUpdateOneRequiredWithoutSubItemsNestedInput
    generalRates?: GeneralRateUpdateManyWithoutSubItemNestedInput
  }

  export type SubItemUncheckedUpdateWithoutPartiesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    itemId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUncheckedUpdateManyWithoutSubItemNestedInput
  }

  export type BiltyUpsertWithWhereUniqueWithoutPartyInput = {
    where: BiltyWhereUniqueInput
    update: XOR<BiltyUpdateWithoutPartyInput, BiltyUncheckedUpdateWithoutPartyInput>
    create: XOR<BiltyCreateWithoutPartyInput, BiltyUncheckedCreateWithoutPartyInput>
  }

  export type BiltyUpdateWithWhereUniqueWithoutPartyInput = {
    where: BiltyWhereUniqueInput
    data: XOR<BiltyUpdateWithoutPartyInput, BiltyUncheckedUpdateWithoutPartyInput>
  }

  export type BiltyUpdateManyWithWhereWithoutPartyInput = {
    where: BiltyScalarWhereInput
    data: XOR<BiltyUpdateManyMutationInput, BiltyUncheckedUpdateManyWithoutPartyInput>
  }

  export type GeneralRateCreateWithoutItemInput = {
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
    city: CityCreateNestedOneWithoutGeneralRatesInput
    subItem?: SubItemCreateNestedOneWithoutGeneralRatesInput
  }

  export type GeneralRateUncheckedCreateWithoutItemInput = {
    id?: number
    cityId: number
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
    subItemId?: number | null
  }

  export type GeneralRateCreateOrConnectWithoutItemInput = {
    where: GeneralRateWhereUniqueInput
    create: XOR<GeneralRateCreateWithoutItemInput, GeneralRateUncheckedCreateWithoutItemInput>
  }

  export type GeneralRateCreateManyItemInputEnvelope = {
    data: GeneralRateCreateManyItemInput | GeneralRateCreateManyItemInput[]
  }

  export type BiltyCreateWithoutItemInput = {
    biltyNumber: string
    biltyDate?: Date | string
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
    voucher?: VoucherCreateNestedOneWithoutBiltiesInput
    city: CityCreateNestedOneWithoutBiltiesInput
    party: PartyCreateNestedOneWithoutBiltiesInput
  }

  export type BiltyUncheckedCreateWithoutItemInput = {
    id?: number
    biltyNumber: string
    biltyDate?: Date | string
    voucherId?: number | null
    cityId: number
    partyId: number
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
  }

  export type BiltyCreateOrConnectWithoutItemInput = {
    where: BiltyWhereUniqueInput
    create: XOR<BiltyCreateWithoutItemInput, BiltyUncheckedCreateWithoutItemInput>
  }

  export type BiltyCreateManyItemInputEnvelope = {
    data: BiltyCreateManyItemInput | BiltyCreateManyItemInput[]
  }

  export type RateHistoryCreateWithoutItemInput = {
    cityId: number
    partyId?: number | null
    oldRent?: number
    newRent?: number
    oldLabor?: number
    newLabor?: number
    changedBy: string
    createdAt?: Date | string
  }

  export type RateHistoryUncheckedCreateWithoutItemInput = {
    id?: number
    cityId: number
    partyId?: number | null
    oldRent?: number
    newRent?: number
    oldLabor?: number
    newLabor?: number
    changedBy: string
    createdAt?: Date | string
  }

  export type RateHistoryCreateOrConnectWithoutItemInput = {
    where: RateHistoryWhereUniqueInput
    create: XOR<RateHistoryCreateWithoutItemInput, RateHistoryUncheckedCreateWithoutItemInput>
  }

  export type RateHistoryCreateManyItemInputEnvelope = {
    data: RateHistoryCreateManyItemInput | RateHistoryCreateManyItemInput[]
  }

  export type PartyCreateWithoutItemInput = {
    name: string
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    city: CityCreateNestedOneWithoutPartiesInput
    subItem?: SubItemCreateNestedOneWithoutPartiesInput
    bilties?: BiltyCreateNestedManyWithoutPartyInput
  }

  export type PartyUncheckedCreateWithoutItemInput = {
    id?: number
    name: string
    cityId: number
    subItemId?: number | null
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    bilties?: BiltyUncheckedCreateNestedManyWithoutPartyInput
  }

  export type PartyCreateOrConnectWithoutItemInput = {
    where: PartyWhereUniqueInput
    create: XOR<PartyCreateWithoutItemInput, PartyUncheckedCreateWithoutItemInput>
  }

  export type PartyCreateManyItemInputEnvelope = {
    data: PartyCreateManyItemInput | PartyCreateManyItemInput[]
  }

  export type SubItemCreateWithoutItemInput = {
    name: string
    isActive?: boolean
    createdAt?: Date | string
    parties?: PartyCreateNestedManyWithoutSubItemInput
    generalRates?: GeneralRateCreateNestedManyWithoutSubItemInput
  }

  export type SubItemUncheckedCreateWithoutItemInput = {
    id?: number
    name: string
    isActive?: boolean
    createdAt?: Date | string
    parties?: PartyUncheckedCreateNestedManyWithoutSubItemInput
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutSubItemInput
  }

  export type SubItemCreateOrConnectWithoutItemInput = {
    where: SubItemWhereUniqueInput
    create: XOR<SubItemCreateWithoutItemInput, SubItemUncheckedCreateWithoutItemInput>
  }

  export type SubItemCreateManyItemInputEnvelope = {
    data: SubItemCreateManyItemInput | SubItemCreateManyItemInput[]
  }

  export type GeneralRateUpsertWithWhereUniqueWithoutItemInput = {
    where: GeneralRateWhereUniqueInput
    update: XOR<GeneralRateUpdateWithoutItemInput, GeneralRateUncheckedUpdateWithoutItemInput>
    create: XOR<GeneralRateCreateWithoutItemInput, GeneralRateUncheckedCreateWithoutItemInput>
  }

  export type GeneralRateUpdateWithWhereUniqueWithoutItemInput = {
    where: GeneralRateWhereUniqueInput
    data: XOR<GeneralRateUpdateWithoutItemInput, GeneralRateUncheckedUpdateWithoutItemInput>
  }

  export type GeneralRateUpdateManyWithWhereWithoutItemInput = {
    where: GeneralRateScalarWhereInput
    data: XOR<GeneralRateUpdateManyMutationInput, GeneralRateUncheckedUpdateManyWithoutItemInput>
  }

  export type BiltyUpsertWithWhereUniqueWithoutItemInput = {
    where: BiltyWhereUniqueInput
    update: XOR<BiltyUpdateWithoutItemInput, BiltyUncheckedUpdateWithoutItemInput>
    create: XOR<BiltyCreateWithoutItemInput, BiltyUncheckedCreateWithoutItemInput>
  }

  export type BiltyUpdateWithWhereUniqueWithoutItemInput = {
    where: BiltyWhereUniqueInput
    data: XOR<BiltyUpdateWithoutItemInput, BiltyUncheckedUpdateWithoutItemInput>
  }

  export type BiltyUpdateManyWithWhereWithoutItemInput = {
    where: BiltyScalarWhereInput
    data: XOR<BiltyUpdateManyMutationInput, BiltyUncheckedUpdateManyWithoutItemInput>
  }

  export type RateHistoryUpsertWithWhereUniqueWithoutItemInput = {
    where: RateHistoryWhereUniqueInput
    update: XOR<RateHistoryUpdateWithoutItemInput, RateHistoryUncheckedUpdateWithoutItemInput>
    create: XOR<RateHistoryCreateWithoutItemInput, RateHistoryUncheckedCreateWithoutItemInput>
  }

  export type RateHistoryUpdateWithWhereUniqueWithoutItemInput = {
    where: RateHistoryWhereUniqueInput
    data: XOR<RateHistoryUpdateWithoutItemInput, RateHistoryUncheckedUpdateWithoutItemInput>
  }

  export type RateHistoryUpdateManyWithWhereWithoutItemInput = {
    where: RateHistoryScalarWhereInput
    data: XOR<RateHistoryUpdateManyMutationInput, RateHistoryUncheckedUpdateManyWithoutItemInput>
  }

  export type RateHistoryScalarWhereInput = {
    AND?: RateHistoryScalarWhereInput | RateHistoryScalarWhereInput[]
    OR?: RateHistoryScalarWhereInput[]
    NOT?: RateHistoryScalarWhereInput | RateHistoryScalarWhereInput[]
    id?: IntFilter<"RateHistory"> | number
    itemId?: IntFilter<"RateHistory"> | number
    cityId?: IntFilter<"RateHistory"> | number
    partyId?: IntNullableFilter<"RateHistory"> | number | null
    oldRent?: IntFilter<"RateHistory"> | number
    newRent?: IntFilter<"RateHistory"> | number
    oldLabor?: IntFilter<"RateHistory"> | number
    newLabor?: IntFilter<"RateHistory"> | number
    changedBy?: StringFilter<"RateHistory"> | string
    createdAt?: DateTimeFilter<"RateHistory"> | Date | string
  }

  export type PartyUpsertWithWhereUniqueWithoutItemInput = {
    where: PartyWhereUniqueInput
    update: XOR<PartyUpdateWithoutItemInput, PartyUncheckedUpdateWithoutItemInput>
    create: XOR<PartyCreateWithoutItemInput, PartyUncheckedCreateWithoutItemInput>
  }

  export type PartyUpdateWithWhereUniqueWithoutItemInput = {
    where: PartyWhereUniqueInput
    data: XOR<PartyUpdateWithoutItemInput, PartyUncheckedUpdateWithoutItemInput>
  }

  export type PartyUpdateManyWithWhereWithoutItemInput = {
    where: PartyScalarWhereInput
    data: XOR<PartyUpdateManyMutationInput, PartyUncheckedUpdateManyWithoutItemInput>
  }

  export type SubItemUpsertWithWhereUniqueWithoutItemInput = {
    where: SubItemWhereUniqueInput
    update: XOR<SubItemUpdateWithoutItemInput, SubItemUncheckedUpdateWithoutItemInput>
    create: XOR<SubItemCreateWithoutItemInput, SubItemUncheckedCreateWithoutItemInput>
  }

  export type SubItemUpdateWithWhereUniqueWithoutItemInput = {
    where: SubItemWhereUniqueInput
    data: XOR<SubItemUpdateWithoutItemInput, SubItemUncheckedUpdateWithoutItemInput>
  }

  export type SubItemUpdateManyWithWhereWithoutItemInput = {
    where: SubItemScalarWhereInput
    data: XOR<SubItemUpdateManyMutationInput, SubItemUncheckedUpdateManyWithoutItemInput>
  }

  export type SubItemScalarWhereInput = {
    AND?: SubItemScalarWhereInput | SubItemScalarWhereInput[]
    OR?: SubItemScalarWhereInput[]
    NOT?: SubItemScalarWhereInput | SubItemScalarWhereInput[]
    id?: IntFilter<"SubItem"> | number
    name?: StringFilter<"SubItem"> | string
    itemId?: IntFilter<"SubItem"> | number
    isActive?: BoolFilter<"SubItem"> | boolean
    createdAt?: DateTimeFilter<"SubItem"> | Date | string
  }

  export type ItemCreateWithoutSubItemsInput = {
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateCreateNestedManyWithoutItemInput
    bilties?: BiltyCreateNestedManyWithoutItemInput
    rateHistory?: RateHistoryCreateNestedManyWithoutItemInput
    parties?: PartyCreateNestedManyWithoutItemInput
  }

  export type ItemUncheckedCreateWithoutSubItemsInput = {
    id?: number
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutItemInput
    bilties?: BiltyUncheckedCreateNestedManyWithoutItemInput
    rateHistory?: RateHistoryUncheckedCreateNestedManyWithoutItemInput
    parties?: PartyUncheckedCreateNestedManyWithoutItemInput
  }

  export type ItemCreateOrConnectWithoutSubItemsInput = {
    where: ItemWhereUniqueInput
    create: XOR<ItemCreateWithoutSubItemsInput, ItemUncheckedCreateWithoutSubItemsInput>
  }

  export type PartyCreateWithoutSubItemInput = {
    name: string
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    city: CityCreateNestedOneWithoutPartiesInput
    item?: ItemCreateNestedOneWithoutPartiesInput
    bilties?: BiltyCreateNestedManyWithoutPartyInput
  }

  export type PartyUncheckedCreateWithoutSubItemInput = {
    id?: number
    name: string
    cityId: number
    itemId?: number | null
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    bilties?: BiltyUncheckedCreateNestedManyWithoutPartyInput
  }

  export type PartyCreateOrConnectWithoutSubItemInput = {
    where: PartyWhereUniqueInput
    create: XOR<PartyCreateWithoutSubItemInput, PartyUncheckedCreateWithoutSubItemInput>
  }

  export type PartyCreateManySubItemInputEnvelope = {
    data: PartyCreateManySubItemInput | PartyCreateManySubItemInput[]
  }

  export type GeneralRateCreateWithoutSubItemInput = {
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
    city: CityCreateNestedOneWithoutGeneralRatesInput
    item: ItemCreateNestedOneWithoutGeneralRatesInput
  }

  export type GeneralRateUncheckedCreateWithoutSubItemInput = {
    id?: number
    cityId: number
    itemId: number
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
  }

  export type GeneralRateCreateOrConnectWithoutSubItemInput = {
    where: GeneralRateWhereUniqueInput
    create: XOR<GeneralRateCreateWithoutSubItemInput, GeneralRateUncheckedCreateWithoutSubItemInput>
  }

  export type GeneralRateCreateManySubItemInputEnvelope = {
    data: GeneralRateCreateManySubItemInput | GeneralRateCreateManySubItemInput[]
  }

  export type ItemUpsertWithoutSubItemsInput = {
    update: XOR<ItemUpdateWithoutSubItemsInput, ItemUncheckedUpdateWithoutSubItemsInput>
    create: XOR<ItemCreateWithoutSubItemsInput, ItemUncheckedCreateWithoutSubItemsInput>
    where?: ItemWhereInput
  }

  export type ItemUpdateToOneWithWhereWithoutSubItemsInput = {
    where?: ItemWhereInput
    data: XOR<ItemUpdateWithoutSubItemsInput, ItemUncheckedUpdateWithoutSubItemsInput>
  }

  export type ItemUpdateWithoutSubItemsInput = {
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUpdateManyWithoutItemNestedInput
    bilties?: BiltyUpdateManyWithoutItemNestedInput
    rateHistory?: RateHistoryUpdateManyWithoutItemNestedInput
    parties?: PartyUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateWithoutSubItemsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUncheckedUpdateManyWithoutItemNestedInput
    bilties?: BiltyUncheckedUpdateManyWithoutItemNestedInput
    rateHistory?: RateHistoryUncheckedUpdateManyWithoutItemNestedInput
    parties?: PartyUncheckedUpdateManyWithoutItemNestedInput
  }

  export type PartyUpsertWithWhereUniqueWithoutSubItemInput = {
    where: PartyWhereUniqueInput
    update: XOR<PartyUpdateWithoutSubItemInput, PartyUncheckedUpdateWithoutSubItemInput>
    create: XOR<PartyCreateWithoutSubItemInput, PartyUncheckedCreateWithoutSubItemInput>
  }

  export type PartyUpdateWithWhereUniqueWithoutSubItemInput = {
    where: PartyWhereUniqueInput
    data: XOR<PartyUpdateWithoutSubItemInput, PartyUncheckedUpdateWithoutSubItemInput>
  }

  export type PartyUpdateManyWithWhereWithoutSubItemInput = {
    where: PartyScalarWhereInput
    data: XOR<PartyUpdateManyMutationInput, PartyUncheckedUpdateManyWithoutSubItemInput>
  }

  export type GeneralRateUpsertWithWhereUniqueWithoutSubItemInput = {
    where: GeneralRateWhereUniqueInput
    update: XOR<GeneralRateUpdateWithoutSubItemInput, GeneralRateUncheckedUpdateWithoutSubItemInput>
    create: XOR<GeneralRateCreateWithoutSubItemInput, GeneralRateUncheckedCreateWithoutSubItemInput>
  }

  export type GeneralRateUpdateWithWhereUniqueWithoutSubItemInput = {
    where: GeneralRateWhereUniqueInput
    data: XOR<GeneralRateUpdateWithoutSubItemInput, GeneralRateUncheckedUpdateWithoutSubItemInput>
  }

  export type GeneralRateUpdateManyWithWhereWithoutSubItemInput = {
    where: GeneralRateScalarWhereInput
    data: XOR<GeneralRateUpdateManyMutationInput, GeneralRateUncheckedUpdateManyWithoutSubItemInput>
  }

  export type CityCreateWithoutGeneralRatesInput = {
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    vouchers?: VoucherCreateNestedManyWithoutCityInput
    bilties?: BiltyCreateNestedManyWithoutCityInput
    parties?: PartyCreateNestedManyWithoutCityInput
  }

  export type CityUncheckedCreateWithoutGeneralRatesInput = {
    id?: number
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    vouchers?: VoucherUncheckedCreateNestedManyWithoutCityInput
    bilties?: BiltyUncheckedCreateNestedManyWithoutCityInput
    parties?: PartyUncheckedCreateNestedManyWithoutCityInput
  }

  export type CityCreateOrConnectWithoutGeneralRatesInput = {
    where: CityWhereUniqueInput
    create: XOR<CityCreateWithoutGeneralRatesInput, CityUncheckedCreateWithoutGeneralRatesInput>
  }

  export type ItemCreateWithoutGeneralRatesInput = {
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    bilties?: BiltyCreateNestedManyWithoutItemInput
    rateHistory?: RateHistoryCreateNestedManyWithoutItemInput
    parties?: PartyCreateNestedManyWithoutItemInput
    subItems?: SubItemCreateNestedManyWithoutItemInput
  }

  export type ItemUncheckedCreateWithoutGeneralRatesInput = {
    id?: number
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    bilties?: BiltyUncheckedCreateNestedManyWithoutItemInput
    rateHistory?: RateHistoryUncheckedCreateNestedManyWithoutItemInput
    parties?: PartyUncheckedCreateNestedManyWithoutItemInput
    subItems?: SubItemUncheckedCreateNestedManyWithoutItemInput
  }

  export type ItemCreateOrConnectWithoutGeneralRatesInput = {
    where: ItemWhereUniqueInput
    create: XOR<ItemCreateWithoutGeneralRatesInput, ItemUncheckedCreateWithoutGeneralRatesInput>
  }

  export type SubItemCreateWithoutGeneralRatesInput = {
    name: string
    isActive?: boolean
    createdAt?: Date | string
    item: ItemCreateNestedOneWithoutSubItemsInput
    parties?: PartyCreateNestedManyWithoutSubItemInput
  }

  export type SubItemUncheckedCreateWithoutGeneralRatesInput = {
    id?: number
    name: string
    itemId: number
    isActive?: boolean
    createdAt?: Date | string
    parties?: PartyUncheckedCreateNestedManyWithoutSubItemInput
  }

  export type SubItemCreateOrConnectWithoutGeneralRatesInput = {
    where: SubItemWhereUniqueInput
    create: XOR<SubItemCreateWithoutGeneralRatesInput, SubItemUncheckedCreateWithoutGeneralRatesInput>
  }

  export type CityUpsertWithoutGeneralRatesInput = {
    update: XOR<CityUpdateWithoutGeneralRatesInput, CityUncheckedUpdateWithoutGeneralRatesInput>
    create: XOR<CityCreateWithoutGeneralRatesInput, CityUncheckedCreateWithoutGeneralRatesInput>
    where?: CityWhereInput
  }

  export type CityUpdateToOneWithWhereWithoutGeneralRatesInput = {
    where?: CityWhereInput
    data: XOR<CityUpdateWithoutGeneralRatesInput, CityUncheckedUpdateWithoutGeneralRatesInput>
  }

  export type CityUpdateWithoutGeneralRatesInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vouchers?: VoucherUpdateManyWithoutCityNestedInput
    bilties?: BiltyUpdateManyWithoutCityNestedInput
    parties?: PartyUpdateManyWithoutCityNestedInput
  }

  export type CityUncheckedUpdateWithoutGeneralRatesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vouchers?: VoucherUncheckedUpdateManyWithoutCityNestedInput
    bilties?: BiltyUncheckedUpdateManyWithoutCityNestedInput
    parties?: PartyUncheckedUpdateManyWithoutCityNestedInput
  }

  export type ItemUpsertWithoutGeneralRatesInput = {
    update: XOR<ItemUpdateWithoutGeneralRatesInput, ItemUncheckedUpdateWithoutGeneralRatesInput>
    create: XOR<ItemCreateWithoutGeneralRatesInput, ItemUncheckedCreateWithoutGeneralRatesInput>
    where?: ItemWhereInput
  }

  export type ItemUpdateToOneWithWhereWithoutGeneralRatesInput = {
    where?: ItemWhereInput
    data: XOR<ItemUpdateWithoutGeneralRatesInput, ItemUncheckedUpdateWithoutGeneralRatesInput>
  }

  export type ItemUpdateWithoutGeneralRatesInput = {
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bilties?: BiltyUpdateManyWithoutItemNestedInput
    rateHistory?: RateHistoryUpdateManyWithoutItemNestedInput
    parties?: PartyUpdateManyWithoutItemNestedInput
    subItems?: SubItemUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateWithoutGeneralRatesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bilties?: BiltyUncheckedUpdateManyWithoutItemNestedInput
    rateHistory?: RateHistoryUncheckedUpdateManyWithoutItemNestedInput
    parties?: PartyUncheckedUpdateManyWithoutItemNestedInput
    subItems?: SubItemUncheckedUpdateManyWithoutItemNestedInput
  }

  export type SubItemUpsertWithoutGeneralRatesInput = {
    update: XOR<SubItemUpdateWithoutGeneralRatesInput, SubItemUncheckedUpdateWithoutGeneralRatesInput>
    create: XOR<SubItemCreateWithoutGeneralRatesInput, SubItemUncheckedCreateWithoutGeneralRatesInput>
    where?: SubItemWhereInput
  }

  export type SubItemUpdateToOneWithWhereWithoutGeneralRatesInput = {
    where?: SubItemWhereInput
    data: XOR<SubItemUpdateWithoutGeneralRatesInput, SubItemUncheckedUpdateWithoutGeneralRatesInput>
  }

  export type SubItemUpdateWithoutGeneralRatesInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    item?: ItemUpdateOneRequiredWithoutSubItemsNestedInput
    parties?: PartyUpdateManyWithoutSubItemNestedInput
  }

  export type SubItemUncheckedUpdateWithoutGeneralRatesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    itemId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parties?: PartyUncheckedUpdateManyWithoutSubItemNestedInput
  }

  export type ItemCreateWithoutRateHistoryInput = {
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateCreateNestedManyWithoutItemInput
    bilties?: BiltyCreateNestedManyWithoutItemInput
    parties?: PartyCreateNestedManyWithoutItemInput
    subItems?: SubItemCreateNestedManyWithoutItemInput
  }

  export type ItemUncheckedCreateWithoutRateHistoryInput = {
    id?: number
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutItemInput
    bilties?: BiltyUncheckedCreateNestedManyWithoutItemInput
    parties?: PartyUncheckedCreateNestedManyWithoutItemInput
    subItems?: SubItemUncheckedCreateNestedManyWithoutItemInput
  }

  export type ItemCreateOrConnectWithoutRateHistoryInput = {
    where: ItemWhereUniqueInput
    create: XOR<ItemCreateWithoutRateHistoryInput, ItemUncheckedCreateWithoutRateHistoryInput>
  }

  export type ItemUpsertWithoutRateHistoryInput = {
    update: XOR<ItemUpdateWithoutRateHistoryInput, ItemUncheckedUpdateWithoutRateHistoryInput>
    create: XOR<ItemCreateWithoutRateHistoryInput, ItemUncheckedCreateWithoutRateHistoryInput>
    where?: ItemWhereInput
  }

  export type ItemUpdateToOneWithWhereWithoutRateHistoryInput = {
    where?: ItemWhereInput
    data: XOR<ItemUpdateWithoutRateHistoryInput, ItemUncheckedUpdateWithoutRateHistoryInput>
  }

  export type ItemUpdateWithoutRateHistoryInput = {
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUpdateManyWithoutItemNestedInput
    bilties?: BiltyUpdateManyWithoutItemNestedInput
    parties?: PartyUpdateManyWithoutItemNestedInput
    subItems?: SubItemUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateWithoutRateHistoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUncheckedUpdateManyWithoutItemNestedInput
    bilties?: BiltyUncheckedUpdateManyWithoutItemNestedInput
    parties?: PartyUncheckedUpdateManyWithoutItemNestedInput
    subItems?: SubItemUncheckedUpdateManyWithoutItemNestedInput
  }

  export type CityCreateWithoutVouchersInput = {
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateCreateNestedManyWithoutCityInput
    bilties?: BiltyCreateNestedManyWithoutCityInput
    parties?: PartyCreateNestedManyWithoutCityInput
  }

  export type CityUncheckedCreateWithoutVouchersInput = {
    id?: number
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutCityInput
    bilties?: BiltyUncheckedCreateNestedManyWithoutCityInput
    parties?: PartyUncheckedCreateNestedManyWithoutCityInput
  }

  export type CityCreateOrConnectWithoutVouchersInput = {
    where: CityWhereUniqueInput
    create: XOR<CityCreateWithoutVouchersInput, CityUncheckedCreateWithoutVouchersInput>
  }

  export type BiltyCreateWithoutVoucherInput = {
    biltyNumber: string
    biltyDate?: Date | string
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
    city: CityCreateNestedOneWithoutBiltiesInput
    party: PartyCreateNestedOneWithoutBiltiesInput
    item: ItemCreateNestedOneWithoutBiltiesInput
  }

  export type BiltyUncheckedCreateWithoutVoucherInput = {
    id?: number
    biltyNumber: string
    biltyDate?: Date | string
    cityId: number
    partyId: number
    itemId: number
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
  }

  export type BiltyCreateOrConnectWithoutVoucherInput = {
    where: BiltyWhereUniqueInput
    create: XOR<BiltyCreateWithoutVoucherInput, BiltyUncheckedCreateWithoutVoucherInput>
  }

  export type BiltyCreateManyVoucherInputEnvelope = {
    data: BiltyCreateManyVoucherInput | BiltyCreateManyVoucherInput[]
  }

  export type CashRecoveryCreateWithoutVoucherInput = {
    expectedAmount?: number
    receivedAmount?: number
    remaining?: number
    status?: string
    updatedAt?: Date | string
    payments?: CashPaymentCreateNestedManyWithoutRecoveryInput
  }

  export type CashRecoveryUncheckedCreateWithoutVoucherInput = {
    id?: number
    expectedAmount?: number
    receivedAmount?: number
    remaining?: number
    status?: string
    updatedAt?: Date | string
    payments?: CashPaymentUncheckedCreateNestedManyWithoutRecoveryInput
  }

  export type CashRecoveryCreateOrConnectWithoutVoucherInput = {
    where: CashRecoveryWhereUniqueInput
    create: XOR<CashRecoveryCreateWithoutVoucherInput, CashRecoveryUncheckedCreateWithoutVoucherInput>
  }

  export type CityUpsertWithoutVouchersInput = {
    update: XOR<CityUpdateWithoutVouchersInput, CityUncheckedUpdateWithoutVouchersInput>
    create: XOR<CityCreateWithoutVouchersInput, CityUncheckedCreateWithoutVouchersInput>
    where?: CityWhereInput
  }

  export type CityUpdateToOneWithWhereWithoutVouchersInput = {
    where?: CityWhereInput
    data: XOR<CityUpdateWithoutVouchersInput, CityUncheckedUpdateWithoutVouchersInput>
  }

  export type CityUpdateWithoutVouchersInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUpdateManyWithoutCityNestedInput
    bilties?: BiltyUpdateManyWithoutCityNestedInput
    parties?: PartyUpdateManyWithoutCityNestedInput
  }

  export type CityUncheckedUpdateWithoutVouchersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUncheckedUpdateManyWithoutCityNestedInput
    bilties?: BiltyUncheckedUpdateManyWithoutCityNestedInput
    parties?: PartyUncheckedUpdateManyWithoutCityNestedInput
  }

  export type BiltyUpsertWithWhereUniqueWithoutVoucherInput = {
    where: BiltyWhereUniqueInput
    update: XOR<BiltyUpdateWithoutVoucherInput, BiltyUncheckedUpdateWithoutVoucherInput>
    create: XOR<BiltyCreateWithoutVoucherInput, BiltyUncheckedCreateWithoutVoucherInput>
  }

  export type BiltyUpdateWithWhereUniqueWithoutVoucherInput = {
    where: BiltyWhereUniqueInput
    data: XOR<BiltyUpdateWithoutVoucherInput, BiltyUncheckedUpdateWithoutVoucherInput>
  }

  export type BiltyUpdateManyWithWhereWithoutVoucherInput = {
    where: BiltyScalarWhereInput
    data: XOR<BiltyUpdateManyMutationInput, BiltyUncheckedUpdateManyWithoutVoucherInput>
  }

  export type CashRecoveryUpsertWithoutVoucherInput = {
    update: XOR<CashRecoveryUpdateWithoutVoucherInput, CashRecoveryUncheckedUpdateWithoutVoucherInput>
    create: XOR<CashRecoveryCreateWithoutVoucherInput, CashRecoveryUncheckedCreateWithoutVoucherInput>
    where?: CashRecoveryWhereInput
  }

  export type CashRecoveryUpdateToOneWithWhereWithoutVoucherInput = {
    where?: CashRecoveryWhereInput
    data: XOR<CashRecoveryUpdateWithoutVoucherInput, CashRecoveryUncheckedUpdateWithoutVoucherInput>
  }

  export type CashRecoveryUpdateWithoutVoucherInput = {
    expectedAmount?: IntFieldUpdateOperationsInput | number
    receivedAmount?: IntFieldUpdateOperationsInput | number
    remaining?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: CashPaymentUpdateManyWithoutRecoveryNestedInput
  }

  export type CashRecoveryUncheckedUpdateWithoutVoucherInput = {
    id?: IntFieldUpdateOperationsInput | number
    expectedAmount?: IntFieldUpdateOperationsInput | number
    receivedAmount?: IntFieldUpdateOperationsInput | number
    remaining?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: CashPaymentUncheckedUpdateManyWithoutRecoveryNestedInput
  }

  export type VoucherCreateWithoutBiltiesInput = {
    voucherDate?: Date | string
    vehicleNumber: string
    driverName?: string | null
    status?: string
    isPaid?: boolean
    totalRent?: number
    totalLabor?: number
    totalBiltyCharges?: number
    totalTt?: number
    totalAdvance?: number
    totalCommission?: number
    deliveryCharges?: number
    laborTip?: number
    vehicleRent?: number
    grandTotal?: number
    cancelReason?: string | null
    dayClosedAt?: Date | string | null
    createdAt?: Date | string
    city: CityCreateNestedOneWithoutVouchersInput
    cashRecovery?: CashRecoveryCreateNestedOneWithoutVoucherInput
  }

  export type VoucherUncheckedCreateWithoutBiltiesInput = {
    id?: number
    voucherDate?: Date | string
    vehicleNumber: string
    driverName?: string | null
    cityId: number
    status?: string
    isPaid?: boolean
    totalRent?: number
    totalLabor?: number
    totalBiltyCharges?: number
    totalTt?: number
    totalAdvance?: number
    totalCommission?: number
    deliveryCharges?: number
    laborTip?: number
    vehicleRent?: number
    grandTotal?: number
    cancelReason?: string | null
    dayClosedAt?: Date | string | null
    createdAt?: Date | string
    cashRecovery?: CashRecoveryUncheckedCreateNestedOneWithoutVoucherInput
  }

  export type VoucherCreateOrConnectWithoutBiltiesInput = {
    where: VoucherWhereUniqueInput
    create: XOR<VoucherCreateWithoutBiltiesInput, VoucherUncheckedCreateWithoutBiltiesInput>
  }

  export type CityCreateWithoutBiltiesInput = {
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateCreateNestedManyWithoutCityInput
    vouchers?: VoucherCreateNestedManyWithoutCityInput
    parties?: PartyCreateNestedManyWithoutCityInput
  }

  export type CityUncheckedCreateWithoutBiltiesInput = {
    id?: number
    name: string
    isActive?: boolean
    deliveryChargeType?: string
    deliveryChargePercent?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutCityInput
    vouchers?: VoucherUncheckedCreateNestedManyWithoutCityInput
    parties?: PartyUncheckedCreateNestedManyWithoutCityInput
  }

  export type CityCreateOrConnectWithoutBiltiesInput = {
    where: CityWhereUniqueInput
    create: XOR<CityCreateWithoutBiltiesInput, CityUncheckedCreateWithoutBiltiesInput>
  }

  export type PartyCreateWithoutBiltiesInput = {
    name: string
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    city: CityCreateNestedOneWithoutPartiesInput
    item?: ItemCreateNestedOneWithoutPartiesInput
    subItem?: SubItemCreateNestedOneWithoutPartiesInput
  }

  export type PartyUncheckedCreateWithoutBiltiesInput = {
    id?: number
    name: string
    cityId: number
    itemId?: number | null
    subItemId?: number | null
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PartyCreateOrConnectWithoutBiltiesInput = {
    where: PartyWhereUniqueInput
    create: XOR<PartyCreateWithoutBiltiesInput, PartyUncheckedCreateWithoutBiltiesInput>
  }

  export type ItemCreateWithoutBiltiesInput = {
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateCreateNestedManyWithoutItemInput
    rateHistory?: RateHistoryCreateNestedManyWithoutItemInput
    parties?: PartyCreateNestedManyWithoutItemInput
    subItems?: SubItemCreateNestedManyWithoutItemInput
  }

  export type ItemUncheckedCreateWithoutBiltiesInput = {
    id?: number
    name: string
    chargeBy?: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    generalRates?: GeneralRateUncheckedCreateNestedManyWithoutItemInput
    rateHistory?: RateHistoryUncheckedCreateNestedManyWithoutItemInput
    parties?: PartyUncheckedCreateNestedManyWithoutItemInput
    subItems?: SubItemUncheckedCreateNestedManyWithoutItemInput
  }

  export type ItemCreateOrConnectWithoutBiltiesInput = {
    where: ItemWhereUniqueInput
    create: XOR<ItemCreateWithoutBiltiesInput, ItemUncheckedCreateWithoutBiltiesInput>
  }

  export type VoucherUpsertWithoutBiltiesInput = {
    update: XOR<VoucherUpdateWithoutBiltiesInput, VoucherUncheckedUpdateWithoutBiltiesInput>
    create: XOR<VoucherCreateWithoutBiltiesInput, VoucherUncheckedCreateWithoutBiltiesInput>
    where?: VoucherWhereInput
  }

  export type VoucherUpdateToOneWithWhereWithoutBiltiesInput = {
    where?: VoucherWhereInput
    data: XOR<VoucherUpdateWithoutBiltiesInput, VoucherUncheckedUpdateWithoutBiltiesInput>
  }

  export type VoucherUpdateWithoutBiltiesInput = {
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    city?: CityUpdateOneRequiredWithoutVouchersNestedInput
    cashRecovery?: CashRecoveryUpdateOneWithoutVoucherNestedInput
  }

  export type VoucherUncheckedUpdateWithoutBiltiesInput = {
    id?: IntFieldUpdateOperationsInput | number
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    cityId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cashRecovery?: CashRecoveryUncheckedUpdateOneWithoutVoucherNestedInput
  }

  export type CityUpsertWithoutBiltiesInput = {
    update: XOR<CityUpdateWithoutBiltiesInput, CityUncheckedUpdateWithoutBiltiesInput>
    create: XOR<CityCreateWithoutBiltiesInput, CityUncheckedCreateWithoutBiltiesInput>
    where?: CityWhereInput
  }

  export type CityUpdateToOneWithWhereWithoutBiltiesInput = {
    where?: CityWhereInput
    data: XOR<CityUpdateWithoutBiltiesInput, CityUncheckedUpdateWithoutBiltiesInput>
  }

  export type CityUpdateWithoutBiltiesInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUpdateManyWithoutCityNestedInput
    vouchers?: VoucherUpdateManyWithoutCityNestedInput
    parties?: PartyUpdateManyWithoutCityNestedInput
  }

  export type CityUncheckedUpdateWithoutBiltiesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    deliveryChargeType?: StringFieldUpdateOperationsInput | string
    deliveryChargePercent?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUncheckedUpdateManyWithoutCityNestedInput
    vouchers?: VoucherUncheckedUpdateManyWithoutCityNestedInput
    parties?: PartyUncheckedUpdateManyWithoutCityNestedInput
  }

  export type PartyUpsertWithoutBiltiesInput = {
    update: XOR<PartyUpdateWithoutBiltiesInput, PartyUncheckedUpdateWithoutBiltiesInput>
    create: XOR<PartyCreateWithoutBiltiesInput, PartyUncheckedCreateWithoutBiltiesInput>
    where?: PartyWhereInput
  }

  export type PartyUpdateToOneWithWhereWithoutBiltiesInput = {
    where?: PartyWhereInput
    data: XOR<PartyUpdateWithoutBiltiesInput, PartyUncheckedUpdateWithoutBiltiesInput>
  }

  export type PartyUpdateWithoutBiltiesInput = {
    name?: StringFieldUpdateOperationsInput | string
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    city?: CityUpdateOneRequiredWithoutPartiesNestedInput
    item?: ItemUpdateOneWithoutPartiesNestedInput
    subItem?: SubItemUpdateOneWithoutPartiesNestedInput
  }

  export type PartyUncheckedUpdateWithoutBiltiesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: NullableIntFieldUpdateOperationsInput | number | null
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemUpsertWithoutBiltiesInput = {
    update: XOR<ItemUpdateWithoutBiltiesInput, ItemUncheckedUpdateWithoutBiltiesInput>
    create: XOR<ItemCreateWithoutBiltiesInput, ItemUncheckedCreateWithoutBiltiesInput>
    where?: ItemWhereInput
  }

  export type ItemUpdateToOneWithWhereWithoutBiltiesInput = {
    where?: ItemWhereInput
    data: XOR<ItemUpdateWithoutBiltiesInput, ItemUncheckedUpdateWithoutBiltiesInput>
  }

  export type ItemUpdateWithoutBiltiesInput = {
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUpdateManyWithoutItemNestedInput
    rateHistory?: RateHistoryUpdateManyWithoutItemNestedInput
    parties?: PartyUpdateManyWithoutItemNestedInput
    subItems?: SubItemUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateWithoutBiltiesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chargeBy?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    generalRates?: GeneralRateUncheckedUpdateManyWithoutItemNestedInput
    rateHistory?: RateHistoryUncheckedUpdateManyWithoutItemNestedInput
    parties?: PartyUncheckedUpdateManyWithoutItemNestedInput
    subItems?: SubItemUncheckedUpdateManyWithoutItemNestedInput
  }

  export type VoucherCreateWithoutCashRecoveryInput = {
    voucherDate?: Date | string
    vehicleNumber: string
    driverName?: string | null
    status?: string
    isPaid?: boolean
    totalRent?: number
    totalLabor?: number
    totalBiltyCharges?: number
    totalTt?: number
    totalAdvance?: number
    totalCommission?: number
    deliveryCharges?: number
    laborTip?: number
    vehicleRent?: number
    grandTotal?: number
    cancelReason?: string | null
    dayClosedAt?: Date | string | null
    createdAt?: Date | string
    city: CityCreateNestedOneWithoutVouchersInput
    bilties?: BiltyCreateNestedManyWithoutVoucherInput
  }

  export type VoucherUncheckedCreateWithoutCashRecoveryInput = {
    id?: number
    voucherDate?: Date | string
    vehicleNumber: string
    driverName?: string | null
    cityId: number
    status?: string
    isPaid?: boolean
    totalRent?: number
    totalLabor?: number
    totalBiltyCharges?: number
    totalTt?: number
    totalAdvance?: number
    totalCommission?: number
    deliveryCharges?: number
    laborTip?: number
    vehicleRent?: number
    grandTotal?: number
    cancelReason?: string | null
    dayClosedAt?: Date | string | null
    createdAt?: Date | string
    bilties?: BiltyUncheckedCreateNestedManyWithoutVoucherInput
  }

  export type VoucherCreateOrConnectWithoutCashRecoveryInput = {
    where: VoucherWhereUniqueInput
    create: XOR<VoucherCreateWithoutCashRecoveryInput, VoucherUncheckedCreateWithoutCashRecoveryInput>
  }

  export type CashPaymentCreateWithoutRecoveryInput = {
    amount?: number
    paymentDate?: Date | string
    paymentMethod?: string | null
    remarks?: string | null
  }

  export type CashPaymentUncheckedCreateWithoutRecoveryInput = {
    id?: number
    amount?: number
    paymentDate?: Date | string
    paymentMethod?: string | null
    remarks?: string | null
  }

  export type CashPaymentCreateOrConnectWithoutRecoveryInput = {
    where: CashPaymentWhereUniqueInput
    create: XOR<CashPaymentCreateWithoutRecoveryInput, CashPaymentUncheckedCreateWithoutRecoveryInput>
  }

  export type CashPaymentCreateManyRecoveryInputEnvelope = {
    data: CashPaymentCreateManyRecoveryInput | CashPaymentCreateManyRecoveryInput[]
  }

  export type VoucherUpsertWithoutCashRecoveryInput = {
    update: XOR<VoucherUpdateWithoutCashRecoveryInput, VoucherUncheckedUpdateWithoutCashRecoveryInput>
    create: XOR<VoucherCreateWithoutCashRecoveryInput, VoucherUncheckedCreateWithoutCashRecoveryInput>
    where?: VoucherWhereInput
  }

  export type VoucherUpdateToOneWithWhereWithoutCashRecoveryInput = {
    where?: VoucherWhereInput
    data: XOR<VoucherUpdateWithoutCashRecoveryInput, VoucherUncheckedUpdateWithoutCashRecoveryInput>
  }

  export type VoucherUpdateWithoutCashRecoveryInput = {
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    city?: CityUpdateOneRequiredWithoutVouchersNestedInput
    bilties?: BiltyUpdateManyWithoutVoucherNestedInput
  }

  export type VoucherUncheckedUpdateWithoutCashRecoveryInput = {
    id?: IntFieldUpdateOperationsInput | number
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    cityId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bilties?: BiltyUncheckedUpdateManyWithoutVoucherNestedInput
  }

  export type CashPaymentUpsertWithWhereUniqueWithoutRecoveryInput = {
    where: CashPaymentWhereUniqueInput
    update: XOR<CashPaymentUpdateWithoutRecoveryInput, CashPaymentUncheckedUpdateWithoutRecoveryInput>
    create: XOR<CashPaymentCreateWithoutRecoveryInput, CashPaymentUncheckedCreateWithoutRecoveryInput>
  }

  export type CashPaymentUpdateWithWhereUniqueWithoutRecoveryInput = {
    where: CashPaymentWhereUniqueInput
    data: XOR<CashPaymentUpdateWithoutRecoveryInput, CashPaymentUncheckedUpdateWithoutRecoveryInput>
  }

  export type CashPaymentUpdateManyWithWhereWithoutRecoveryInput = {
    where: CashPaymentScalarWhereInput
    data: XOR<CashPaymentUpdateManyMutationInput, CashPaymentUncheckedUpdateManyWithoutRecoveryInput>
  }

  export type CashPaymentScalarWhereInput = {
    AND?: CashPaymentScalarWhereInput | CashPaymentScalarWhereInput[]
    OR?: CashPaymentScalarWhereInput[]
    NOT?: CashPaymentScalarWhereInput | CashPaymentScalarWhereInput[]
    id?: IntFilter<"CashPayment"> | number
    recoveryId?: IntFilter<"CashPayment"> | number
    amount?: IntFilter<"CashPayment"> | number
    paymentDate?: DateTimeFilter<"CashPayment"> | Date | string
    paymentMethod?: StringNullableFilter<"CashPayment"> | string | null
    remarks?: StringNullableFilter<"CashPayment"> | string | null
  }

  export type CashRecoveryCreateWithoutPaymentsInput = {
    expectedAmount?: number
    receivedAmount?: number
    remaining?: number
    status?: string
    updatedAt?: Date | string
    voucher: VoucherCreateNestedOneWithoutCashRecoveryInput
  }

  export type CashRecoveryUncheckedCreateWithoutPaymentsInput = {
    id?: number
    voucherId: number
    expectedAmount?: number
    receivedAmount?: number
    remaining?: number
    status?: string
    updatedAt?: Date | string
  }

  export type CashRecoveryCreateOrConnectWithoutPaymentsInput = {
    where: CashRecoveryWhereUniqueInput
    create: XOR<CashRecoveryCreateWithoutPaymentsInput, CashRecoveryUncheckedCreateWithoutPaymentsInput>
  }

  export type CashRecoveryUpsertWithoutPaymentsInput = {
    update: XOR<CashRecoveryUpdateWithoutPaymentsInput, CashRecoveryUncheckedUpdateWithoutPaymentsInput>
    create: XOR<CashRecoveryCreateWithoutPaymentsInput, CashRecoveryUncheckedCreateWithoutPaymentsInput>
    where?: CashRecoveryWhereInput
  }

  export type CashRecoveryUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: CashRecoveryWhereInput
    data: XOR<CashRecoveryUpdateWithoutPaymentsInput, CashRecoveryUncheckedUpdateWithoutPaymentsInput>
  }

  export type CashRecoveryUpdateWithoutPaymentsInput = {
    expectedAmount?: IntFieldUpdateOperationsInput | number
    receivedAmount?: IntFieldUpdateOperationsInput | number
    remaining?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    voucher?: VoucherUpdateOneRequiredWithoutCashRecoveryNestedInput
  }

  export type CashRecoveryUncheckedUpdateWithoutPaymentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    voucherId?: IntFieldUpdateOperationsInput | number
    expectedAmount?: IntFieldUpdateOperationsInput | number
    receivedAmount?: IntFieldUpdateOperationsInput | number
    remaining?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralRateCreateManyCityInput = {
    id?: number
    itemId: number
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
    subItemId?: number | null
  }

  export type VoucherCreateManyCityInput = {
    id?: number
    voucherDate?: Date | string
    vehicleNumber: string
    driverName?: string | null
    status?: string
    isPaid?: boolean
    totalRent?: number
    totalLabor?: number
    totalBiltyCharges?: number
    totalTt?: number
    totalAdvance?: number
    totalCommission?: number
    deliveryCharges?: number
    laborTip?: number
    vehicleRent?: number
    grandTotal?: number
    cancelReason?: string | null
    dayClosedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type BiltyCreateManyCityInput = {
    id?: number
    biltyNumber: string
    biltyDate?: Date | string
    voucherId?: number | null
    partyId: number
    itemId: number
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
  }

  export type PartyCreateManyCityInput = {
    id?: number
    name: string
    itemId?: number | null
    subItemId?: number | null
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GeneralRateUpdateWithoutCityInput = {
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    item?: ItemUpdateOneRequiredWithoutGeneralRatesNestedInput
    subItem?: SubItemUpdateOneWithoutGeneralRatesNestedInput
  }

  export type GeneralRateUncheckedUpdateWithoutCityInput = {
    id?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type GeneralRateUncheckedUpdateManyWithoutCityInput = {
    id?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type VoucherUpdateWithoutCityInput = {
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bilties?: BiltyUpdateManyWithoutVoucherNestedInput
    cashRecovery?: CashRecoveryUpdateOneWithoutVoucherNestedInput
  }

  export type VoucherUncheckedUpdateWithoutCityInput = {
    id?: IntFieldUpdateOperationsInput | number
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bilties?: BiltyUncheckedUpdateManyWithoutVoucherNestedInput
    cashRecovery?: CashRecoveryUncheckedUpdateOneWithoutVoucherNestedInput
  }

  export type VoucherUncheckedUpdateManyWithoutCityInput = {
    id?: IntFieldUpdateOperationsInput | number
    voucherDate?: DateTimeFieldUpdateOperationsInput | Date | string
    vehicleNumber?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    totalRent?: IntFieldUpdateOperationsInput | number
    totalLabor?: IntFieldUpdateOperationsInput | number
    totalBiltyCharges?: IntFieldUpdateOperationsInput | number
    totalTt?: IntFieldUpdateOperationsInput | number
    totalAdvance?: IntFieldUpdateOperationsInput | number
    totalCommission?: IntFieldUpdateOperationsInput | number
    deliveryCharges?: IntFieldUpdateOperationsInput | number
    laborTip?: IntFieldUpdateOperationsInput | number
    vehicleRent?: IntFieldUpdateOperationsInput | number
    grandTotal?: IntFieldUpdateOperationsInput | number
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    dayClosedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BiltyUpdateWithoutCityInput = {
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    voucher?: VoucherUpdateOneWithoutBiltiesNestedInput
    party?: PartyUpdateOneRequiredWithoutBiltiesNestedInput
    item?: ItemUpdateOneRequiredWithoutBiltiesNestedInput
  }

  export type BiltyUncheckedUpdateWithoutCityInput = {
    id?: IntFieldUpdateOperationsInput | number
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    voucherId?: NullableIntFieldUpdateOperationsInput | number | null
    partyId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BiltyUncheckedUpdateManyWithoutCityInput = {
    id?: IntFieldUpdateOperationsInput | number
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    voucherId?: NullableIntFieldUpdateOperationsInput | number | null
    partyId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartyUpdateWithoutCityInput = {
    name?: StringFieldUpdateOperationsInput | string
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    item?: ItemUpdateOneWithoutPartiesNestedInput
    subItem?: SubItemUpdateOneWithoutPartiesNestedInput
    bilties?: BiltyUpdateManyWithoutPartyNestedInput
  }

  export type PartyUncheckedUpdateWithoutCityInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    itemId?: NullableIntFieldUpdateOperationsInput | number | null
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bilties?: BiltyUncheckedUpdateManyWithoutPartyNestedInput
  }

  export type PartyUncheckedUpdateManyWithoutCityInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    itemId?: NullableIntFieldUpdateOperationsInput | number | null
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BiltyCreateManyPartyInput = {
    id?: number
    biltyNumber: string
    biltyDate?: Date | string
    voucherId?: number | null
    cityId: number
    itemId: number
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
  }

  export type BiltyUpdateWithoutPartyInput = {
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    voucher?: VoucherUpdateOneWithoutBiltiesNestedInput
    city?: CityUpdateOneRequiredWithoutBiltiesNestedInput
    item?: ItemUpdateOneRequiredWithoutBiltiesNestedInput
  }

  export type BiltyUncheckedUpdateWithoutPartyInput = {
    id?: IntFieldUpdateOperationsInput | number
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    voucherId?: NullableIntFieldUpdateOperationsInput | number | null
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BiltyUncheckedUpdateManyWithoutPartyInput = {
    id?: IntFieldUpdateOperationsInput | number
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    voucherId?: NullableIntFieldUpdateOperationsInput | number | null
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralRateCreateManyItemInput = {
    id?: number
    cityId: number
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
    subItemId?: number | null
  }

  export type BiltyCreateManyItemInput = {
    id?: number
    biltyNumber: string
    biltyDate?: Date | string
    voucherId?: number | null
    cityId: number
    partyId: number
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
  }

  export type RateHistoryCreateManyItemInput = {
    id?: number
    cityId: number
    partyId?: number | null
    oldRent?: number
    newRent?: number
    oldLabor?: number
    newLabor?: number
    changedBy: string
    createdAt?: Date | string
  }

  export type PartyCreateManyItemInput = {
    id?: number
    name: string
    cityId: number
    subItemId?: number | null
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubItemCreateManyItemInput = {
    id?: number
    name: string
    isActive?: boolean
    createdAt?: Date | string
  }

  export type GeneralRateUpdateWithoutItemInput = {
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    city?: CityUpdateOneRequiredWithoutGeneralRatesNestedInput
    subItem?: SubItemUpdateOneWithoutGeneralRatesNestedInput
  }

  export type GeneralRateUncheckedUpdateWithoutItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    cityId?: IntFieldUpdateOperationsInput | number
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type GeneralRateUncheckedUpdateManyWithoutItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    cityId?: IntFieldUpdateOperationsInput | number
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type BiltyUpdateWithoutItemInput = {
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    voucher?: VoucherUpdateOneWithoutBiltiesNestedInput
    city?: CityUpdateOneRequiredWithoutBiltiesNestedInput
    party?: PartyUpdateOneRequiredWithoutBiltiesNestedInput
  }

  export type BiltyUncheckedUpdateWithoutItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    voucherId?: NullableIntFieldUpdateOperationsInput | number | null
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: IntFieldUpdateOperationsInput | number
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BiltyUncheckedUpdateManyWithoutItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    voucherId?: NullableIntFieldUpdateOperationsInput | number | null
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: IntFieldUpdateOperationsInput | number
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateHistoryUpdateWithoutItemInput = {
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: NullableIntFieldUpdateOperationsInput | number | null
    oldRent?: IntFieldUpdateOperationsInput | number
    newRent?: IntFieldUpdateOperationsInput | number
    oldLabor?: IntFieldUpdateOperationsInput | number
    newLabor?: IntFieldUpdateOperationsInput | number
    changedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateHistoryUncheckedUpdateWithoutItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: NullableIntFieldUpdateOperationsInput | number | null
    oldRent?: IntFieldUpdateOperationsInput | number
    newRent?: IntFieldUpdateOperationsInput | number
    oldLabor?: IntFieldUpdateOperationsInput | number
    newLabor?: IntFieldUpdateOperationsInput | number
    changedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateHistoryUncheckedUpdateManyWithoutItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: NullableIntFieldUpdateOperationsInput | number | null
    oldRent?: IntFieldUpdateOperationsInput | number
    newRent?: IntFieldUpdateOperationsInput | number
    oldLabor?: IntFieldUpdateOperationsInput | number
    newLabor?: IntFieldUpdateOperationsInput | number
    changedBy?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartyUpdateWithoutItemInput = {
    name?: StringFieldUpdateOperationsInput | string
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    city?: CityUpdateOneRequiredWithoutPartiesNestedInput
    subItem?: SubItemUpdateOneWithoutPartiesNestedInput
    bilties?: BiltyUpdateManyWithoutPartyNestedInput
  }

  export type PartyUncheckedUpdateWithoutItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    cityId?: IntFieldUpdateOperationsInput | number
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bilties?: BiltyUncheckedUpdateManyWithoutPartyNestedInput
  }

  export type PartyUncheckedUpdateManyWithoutItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    cityId?: IntFieldUpdateOperationsInput | number
    subItemId?: NullableIntFieldUpdateOperationsInput | number | null
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubItemUpdateWithoutItemInput = {
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parties?: PartyUpdateManyWithoutSubItemNestedInput
    generalRates?: GeneralRateUpdateManyWithoutSubItemNestedInput
  }

  export type SubItemUncheckedUpdateWithoutItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parties?: PartyUncheckedUpdateManyWithoutSubItemNestedInput
    generalRates?: GeneralRateUncheckedUpdateManyWithoutSubItemNestedInput
  }

  export type SubItemUncheckedUpdateManyWithoutItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PartyCreateManySubItemInput = {
    id?: number
    name: string
    cityId: number
    itemId?: number | null
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    partyType?: string
    ttEnabled?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GeneralRateCreateManySubItemInput = {
    id?: number
    cityId: number
    itemId: number
    rentRate?: number
    laborRate?: number
    biltyCharges?: number
    tt?: number
  }

  export type PartyUpdateWithoutSubItemInput = {
    name?: StringFieldUpdateOperationsInput | string
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    city?: CityUpdateOneRequiredWithoutPartiesNestedInput
    item?: ItemUpdateOneWithoutPartiesNestedInput
    bilties?: BiltyUpdateManyWithoutPartyNestedInput
  }

  export type PartyUncheckedUpdateWithoutSubItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: NullableIntFieldUpdateOperationsInput | number | null
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bilties?: BiltyUncheckedUpdateManyWithoutPartyNestedInput
  }

  export type PartyUncheckedUpdateManyWithoutSubItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: NullableIntFieldUpdateOperationsInput | number | null
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    partyType?: StringFieldUpdateOperationsInput | string
    ttEnabled?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralRateUpdateWithoutSubItemInput = {
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    city?: CityUpdateOneRequiredWithoutGeneralRatesNestedInput
    item?: ItemUpdateOneRequiredWithoutGeneralRatesNestedInput
  }

  export type GeneralRateUncheckedUpdateWithoutSubItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
  }

  export type GeneralRateUncheckedUpdateManyWithoutSubItemInput = {
    id?: IntFieldUpdateOperationsInput | number
    cityId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    rentRate?: IntFieldUpdateOperationsInput | number
    laborRate?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
  }

  export type BiltyCreateManyVoucherInput = {
    id?: number
    biltyNumber: string
    biltyDate?: Date | string
    cityId: number
    partyId: number
    itemId: number
    subCity?: string | null
    senderName?: string | null
    quantity?: number
    weightQty?: number
    rent?: number
    labor?: number
    biltyCharges?: number
    tt?: number
    advance?: number
    commission?: number
    isFree?: boolean
    isPaid?: boolean
    status?: string
    cancelReason?: string | null
    createdAt?: Date | string
  }

  export type BiltyUpdateWithoutVoucherInput = {
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    city?: CityUpdateOneRequiredWithoutBiltiesNestedInput
    party?: PartyUpdateOneRequiredWithoutBiltiesNestedInput
    item?: ItemUpdateOneRequiredWithoutBiltiesNestedInput
  }

  export type BiltyUncheckedUpdateWithoutVoucherInput = {
    id?: IntFieldUpdateOperationsInput | number
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BiltyUncheckedUpdateManyWithoutVoucherInput = {
    id?: IntFieldUpdateOperationsInput | number
    biltyNumber?: StringFieldUpdateOperationsInput | string
    biltyDate?: DateTimeFieldUpdateOperationsInput | Date | string
    cityId?: IntFieldUpdateOperationsInput | number
    partyId?: IntFieldUpdateOperationsInput | number
    itemId?: IntFieldUpdateOperationsInput | number
    subCity?: NullableStringFieldUpdateOperationsInput | string | null
    senderName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    weightQty?: IntFieldUpdateOperationsInput | number
    rent?: IntFieldUpdateOperationsInput | number
    labor?: IntFieldUpdateOperationsInput | number
    biltyCharges?: IntFieldUpdateOperationsInput | number
    tt?: IntFieldUpdateOperationsInput | number
    advance?: IntFieldUpdateOperationsInput | number
    commission?: IntFieldUpdateOperationsInput | number
    isFree?: BoolFieldUpdateOperationsInput | boolean
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    cancelReason?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CashPaymentCreateManyRecoveryInput = {
    id?: number
    amount?: number
    paymentDate?: Date | string
    paymentMethod?: string | null
    remarks?: string | null
  }

  export type CashPaymentUpdateWithoutRecoveryInput = {
    amount?: IntFieldUpdateOperationsInput | number
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CashPaymentUncheckedUpdateWithoutRecoveryInput = {
    id?: IntFieldUpdateOperationsInput | number
    amount?: IntFieldUpdateOperationsInput | number
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CashPaymentUncheckedUpdateManyWithoutRecoveryInput = {
    id?: IntFieldUpdateOperationsInput | number
    amount?: IntFieldUpdateOperationsInput | number
    paymentDate?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use CityCountOutputTypeDefaultArgs instead
     */
    export type CityCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CityCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PartyCountOutputTypeDefaultArgs instead
     */
    export type PartyCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PartyCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ItemCountOutputTypeDefaultArgs instead
     */
    export type ItemCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ItemCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SubItemCountOutputTypeDefaultArgs instead
     */
    export type SubItemCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SubItemCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VoucherCountOutputTypeDefaultArgs instead
     */
    export type VoucherCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VoucherCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CashRecoveryCountOutputTypeDefaultArgs instead
     */
    export type CashRecoveryCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CashRecoveryCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserDefaultArgs instead
     */
    export type UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CityDefaultArgs instead
     */
    export type CityArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CityDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PartyDefaultArgs instead
     */
    export type PartyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PartyDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ItemDefaultArgs instead
     */
    export type ItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ItemDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SubItemDefaultArgs instead
     */
    export type SubItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SubItemDefaultArgs<ExtArgs>
    /**
     * @deprecated Use GeneralRateDefaultArgs instead
     */
    export type GeneralRateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = GeneralRateDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RateHistoryDefaultArgs instead
     */
    export type RateHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RateHistoryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VoucherDefaultArgs instead
     */
    export type VoucherArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VoucherDefaultArgs<ExtArgs>
    /**
     * @deprecated Use BiltyDefaultArgs instead
     */
    export type BiltyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = BiltyDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CashRecoveryDefaultArgs instead
     */
    export type CashRecoveryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CashRecoveryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CashPaymentDefaultArgs instead
     */
    export type CashPaymentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CashPaymentDefaultArgs<ExtArgs>
    /**
     * @deprecated Use BackupLogDefaultArgs instead
     */
    export type BackupLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = BackupLogDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AuditLogDefaultArgs instead
     */
    export type AuditLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AuditLogDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ExpenseDefaultArgs instead
     */
    export type ExpenseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ExpenseDefaultArgs<ExtArgs>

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