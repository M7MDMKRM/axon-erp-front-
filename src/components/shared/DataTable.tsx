import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function DataTable() {
  return (
    <div className="bg-bg2 border border-border rounded-2xl flex flex-col overflow-hidden shadow-xl">
      {/* Table Toolbar */}
      <div className="p-5 border-b border-border flex justify-between items-center bg-bg2">
        <input 
          type="text" 
          placeholder="بحث سريع..." 
          className="bg-bg3 border border-border rounded-xl px-5 py-2.5 text-sm text-white focus:outline-none focus:border-red focus:ring-1 focus:ring-red w-72 transition-all shadow-inner"
        />
        <div className="flex items-center space-x-2 space-x-reverse">
          <Button variant="outline" size="sm" className="border-border hover:bg-bg3 hover:text-white transition-colors rounded-lg">طباعة</Button>
          <Button variant="outline" size="sm" className="border-border hover:bg-bg3 hover:text-white transition-colors rounded-lg text-red">PDF</Button>
          <Button variant="outline" size="sm" className="border-border hover:bg-bg3 hover:text-white transition-colors rounded-lg text-green">Excel</Button>
        </div>
      </div>
      
      {/* Table Content */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-bg3">
            <TableRow className="border-border hover:bg-bg3">
              <TableHead className="text-right text-muted-foreground font-bold">الكود</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold">الاسم</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold">القسم</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold">السعر</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold">الكمية</TableHead>
              <TableHead className="text-left text-muted-foreground font-bold">إجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="border-border hover:bg-bg3/50 transition-colors">
              <TableCell className="font-medium text-white">PRD-001</TableCell>
              <TableCell className="text-white font-bold">لابتوب ديل XPS</TableCell>
              <TableCell className="text-muted-foreground">إلكترونيات</TableCell>
              <TableCell className="text-white">35,000 ج.م</TableCell>
              <TableCell>
                <span className="bg-green/10 text-green px-3 py-1 rounded-full text-xs font-bold border border-green/20">15 متوفر</span>
              </TableCell>
              <TableCell className="text-left">
                <button className="text-muted-foreground hover:text-white ml-3 transition-colors">تعديل</button>
                <button className="text-red hover:text-red-hot transition-colors font-medium">حذف</button>
              </TableCell>
            </TableRow>
            <TableRow className="border-border hover:bg-bg3/50 transition-colors">
              <TableCell className="font-medium text-white">PRD-002</TableCell>
              <TableCell className="text-white font-bold">طابعة كانون لاسلكية</TableCell>
              <TableCell className="text-muted-foreground">إلكترونيات</TableCell>
              <TableCell className="text-white">6,500 ج.م</TableCell>
              <TableCell>
                <span className="bg-yellow/10 text-yellow px-3 py-1 rounded-full text-xs font-bold border border-yellow/20">3 نواقص</span>
              </TableCell>
              <TableCell className="text-left">
                <button className="text-muted-foreground hover:text-white ml-3 transition-colors">تعديل</button>
                <button className="text-red hover:text-red-hot transition-colors font-medium">حذف</button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      
      {/* Pagination */}
      <div className="p-4 border-t border-border flex justify-between items-center bg-bg2 text-sm text-muted-foreground">
        <div className="font-medium">عرض 1 إلى 10 من أصل 50 سجل</div>
        <div className="flex items-center space-x-1.5 space-x-reverse">
          <Button variant="outline" size="sm" className="border-border w-9 h-9 p-0 hover:bg-bg3 rounded-lg">«</Button>
          <Button variant="outline" size="sm" className="border-border w-9 h-9 p-0 hover:bg-bg3 rounded-lg">‹</Button>
          <Button variant="outline" size="sm" className="border-border w-9 h-9 p-0 bg-red text-white border-red hover:bg-red-hot shadow-md rounded-lg">1</Button>
          <Button variant="outline" size="sm" className="border-border w-9 h-9 p-0 hover:bg-bg3 rounded-lg">2</Button>
          <Button variant="outline" size="sm" className="border-border w-9 h-9 p-0 hover:bg-bg3 rounded-lg">3</Button>
          <Button variant="outline" size="sm" className="border-border w-9 h-9 p-0 hover:bg-bg3 rounded-lg">›</Button>
          <Button variant="outline" size="sm" className="border-border w-9 h-9 p-0 hover:bg-bg3 rounded-lg">»</Button>
        </div>
      </div>
    </div>
  );
}
