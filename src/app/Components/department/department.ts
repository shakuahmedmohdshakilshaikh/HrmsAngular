import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DepartmentService } from '../../service/departmentService';
import { MaterialModule } from '../../Material.Module';
import { ViewChild, TemplateRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-department',
  imports: [MaterialModule],
  templateUrl: './department.html',
  styleUrl: './department.scss',
})


export class Department implements OnInit {

    @ViewChild('editDialog') editDialog!: TemplateRef<any>;
    @ViewChild('addDialog') addDialog!: TemplateRef<any>;

  departments: any[] = [];
  displayedColumns: string[] = ['id','name','status','createdBy','updatedBy','actions'];

  pageNumber = 1;
  pageSize = 5;

  constructor(private deptService: DepartmentService,
       private cd: ChangeDetectorRef,  public dialog: MatDialog ) {}

  ngOnInit() {
    this.loadDepartments();
  }

 

totalPages = 0;
currentPage = 1;
statusFilter: string = '';
searchText = '';
sortBy: string = 'DepartmentName';
sortOrder: string = 'asc';

 totalRecords: number = 0; 

allDepartments: any[] = [];


newDept: any = {
  departmentName: '',
  status: 'Active'
};

loadDepartments() {
  this.deptService.getDepartments(this.currentPage, this.pageSize, this.statusFilter, this.searchText, this.sortBy, this.sortOrder).subscribe(res => {
      this.departments = res.data.data;
      this.allDepartments = res.data.data;
      this.totalPages = res.data.totalPages;
       this.totalRecords = res.data.totalRecords;
        this.cd.detectChanges(); 
    });
}

applyFilter() {
  this.departments = this.allDepartments.filter(d =>
    d.departmentName.toLowerCase().includes(this.searchText.toLowerCase())
  );
}

// change page
changePage(page: number) {
  this.currentPage = page;
  this.loadDepartments();
}

  

  openAddDialog() {
  this.newDept = {
    departmentName: '',
    status: 'Active'
  };

  this.dialog.open(this.addDialog, {
    width: '400px'
  });
}

saveDepartment() {
  const body = {
    departmentName: this.newDept.departmentName,
    status: this.newDept.status,
    createdBy: 'Admin',
    updatedBy: 'Admin'
  };

  this.deptService.addDepartment(body)
    .subscribe(() => {
      this.dialog.closeAll();
      this.loadDepartments();
    });
}

  // DELETE
  deleteDepartment(id: number) {
    this.deptService.deleteDepartment(id)
      .subscribe(() => this.loadDepartments());
  }

  openEditDialog(row: any) {
  this.dialog.open(this.editDialog, {
    width: '400px',
    data: { ...row } // clone object
  });
}

updateDepartment(data: any) {
  this.deptService.updateDepartment(data)
    .subscribe(() => {
      this.dialog.closeAll();
      this.loadDepartments();
    });
}

onPageChange(event: PageEvent) {
  this.pageSize = event.pageSize;
  this.currentPage = event.pageIndex + 1; 

  this.loadDepartments(); 
}

onSort(column: string) {

  if (this.sortBy === column) {
    // toggle
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
  } else {
    this.sortBy = column;
    this.sortOrder = 'asc';
  }

  this.loadDepartments();
}

getExportData() {
  return this.departments.map(d => ({
    Id: d.departmentId,
    Name: d.departmentName,
    Status: d.status,
    CreatedBy: d.createdBy,
    ModifiedBy: d.updatedBy
  }));
}

exportExcel() {
  const data = this.getExportData();

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = { Sheets: { 'Departments': worksheet }, SheetNames: ['Departments'] };

  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

  const blob = new Blob([excelBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });

  FileSaver.saveAs(blob, 'Departments.xlsx');
}

exportPDF() {
  const doc = new jsPDF();

  const data = this.getExportData();

  const columns = Object.keys(data[0]);
  const rows = data.map(obj => Object.values(obj));

  autoTable(doc, {
    head: [columns],
    body: rows,
  });

  doc.save('Departments.pdf');
}
}


