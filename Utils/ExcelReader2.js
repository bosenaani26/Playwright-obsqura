const XLSX = require('xlsx')//importing the xlsx library 
//import *as XLSX from 'xlsx'
function getCellData(row,column){
    const workbook = XLSX.readFile('testdata/Applicationdata.xlsx')
    const sheet=workbook.Sheets['loginpage'] //sheet name specified as loginpage
    const cellValue=XLSX.utils.encode_cell({
    r:row-1,
    c:column-1
})
const cell=sheet[cellValue]
return cell?cell.v:undefined
} 
module.exports={getCellData} 