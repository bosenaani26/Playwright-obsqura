Feature: InventoryPage
Scenario: Verify inventory items count inventory items for different users
Given user is on application loginpage
When user locks in with username "<username>" and password "<password>"
Then user should see "<result>"
And inventory item count should be "<count>"

Examples:
|username|password|result|count|
|standard_user|secret_sauce|Inventory Page|6|
|Problem_user|secret_sauce|Inventory Page|6|
|locked_out_user|secret_sauce|Error Message|0|

