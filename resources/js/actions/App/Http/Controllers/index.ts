import ToolController from './ToolController'
import LoanController from './LoanController'
import UserController from './UserController'
import ItemController from './ItemController'
import TransactionController from './TransactionController'
import TransactionDetailController from './TransactionDetailController'
import AprioriRuleController from './AprioriRuleController'
import Settings from './Settings'
const Controllers = {
    ToolController: Object.assign(ToolController, ToolController),
LoanController: Object.assign(LoanController, LoanController),
UserController: Object.assign(UserController, UserController),
ItemController: Object.assign(ItemController, ItemController),
TransactionController: Object.assign(TransactionController, TransactionController),
TransactionDetailController: Object.assign(TransactionDetailController, TransactionDetailController),
AprioriRuleController: Object.assign(AprioriRuleController, AprioriRuleController),
Settings: Object.assign(Settings, Settings),
}

export default Controllers