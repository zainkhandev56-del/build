
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  Serializable: 'Serializable'
});

exports.Prisma.UserScalarFieldEnum = {
  id: 'id',
  username: 'username',
  passwordHash: 'passwordHash',
  role: 'role',
  createdAt: 'createdAt'
};

exports.Prisma.CityScalarFieldEnum = {
  id: 'id',
  name: 'name',
  isActive: 'isActive',
  deliveryChargeType: 'deliveryChargeType',
  deliveryChargePercent: 'deliveryChargePercent',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.PartyScalarFieldEnum = {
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

exports.Prisma.ItemScalarFieldEnum = {
  id: 'id',
  name: 'name',
  chargeBy: 'chargeBy',
  isActive: 'isActive',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.SubItemScalarFieldEnum = {
  id: 'id',
  name: 'name',
  itemId: 'itemId',
  isActive: 'isActive',
  createdAt: 'createdAt'
};

exports.Prisma.GeneralRateScalarFieldEnum = {
  id: 'id',
  cityId: 'cityId',
  itemId: 'itemId',
  rentRate: 'rentRate',
  laborRate: 'laborRate',
  biltyCharges: 'biltyCharges',
  tt: 'tt',
  subItemId: 'subItemId'
};

exports.Prisma.RateHistoryScalarFieldEnum = {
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

exports.Prisma.VoucherScalarFieldEnum = {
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

exports.Prisma.BiltyScalarFieldEnum = {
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

exports.Prisma.CashRecoveryScalarFieldEnum = {
  id: 'id',
  voucherId: 'voucherId',
  expectedAmount: 'expectedAmount',
  receivedAmount: 'receivedAmount',
  remaining: 'remaining',
  status: 'status',
  updatedAt: 'updatedAt'
};

exports.Prisma.CashPaymentScalarFieldEnum = {
  id: 'id',
  recoveryId: 'recoveryId',
  amount: 'amount',
  paymentDate: 'paymentDate',
  paymentMethod: 'paymentMethod',
  remarks: 'remarks'
};

exports.Prisma.BackupLogScalarFieldEnum = {
  id: 'id',
  backupPath: 'backupPath',
  takenAt: 'takenAt',
  sizeMb: 'sizeMb'
};

exports.Prisma.AuditLogScalarFieldEnum = {
  id: 'id',
  action: 'action',
  entity: 'entity',
  entityId: 'entityId',
  details: 'details',
  performedBy: 'performedBy',
  createdAt: 'createdAt'
};

exports.Prisma.ExpenseScalarFieldEnum = {
  id: 'id',
  description: 'description',
  amount: 'amount',
  icon: 'icon',
  category: 'category',
  expenseDate: 'expenseDate',
  createdAt: 'createdAt'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};


exports.Prisma.ModelName = {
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

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
