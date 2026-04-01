import { ChangeDetectorRef, Component, TemplateRef, ViewChild } from '@angular/core';
import { MaterialModule } from '../../Material.Module';
import { DesignationService } from '../../service/designation-service';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { DepartmentService } from '../../service/departmentService';

@Component({
  selector: 'app-designation',
  imports: [MaterialModule],
  templateUrl: './designation.html',
  styleUrl: './designation.scss',
})
export class Designation {

  @ViewChild('addDialog') addDialog!: TemplateRef<any>;
  @ViewChild('editDialog') editDialog!: TemplateRef<any>;

  designations: any[] = [];
  departments: any[] = [];

  displayedColumns: string[] = [
    'designationId',
    'designationName',
    'departmentName', // FIXED
    'status',
    'createdBy',
    'updatedBy',
    'actions'
  ];

  currentPage = 1;
  pageSize = 5;
  totalRecords = 0;

  searchText = '';
  statusFilter = '';
  sortBy = 'designationName';
  sortOrder = 'asc';

  newDesignation: any = {
    designationName: '',
    departmentId: null,
    status: 'Active'
  };

  constructor(
    private designationService: DesignationService,
     private departmentService: DepartmentService, 
    private cd: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit() {
    this.loadDesignation();
  }

  // LOAD DESIGNATION
  loadDesignation() {
    this.designationService.getDesignation(
      this.currentPage,
      this.pageSize,
      this.statusFilter,
      this.searchText,
      this.sortBy,
      this.sortOrder
    ).subscribe(res => {
      if (res.success) {
        this.designations = res.data.data;
        this.totalRecords = res.data.totalRecords;
      }
      this.cd.detectChanges();
    });
  }

  //  LOAD DEPARTMENTS
  loadDepartments() {
  this.departmentService.getAllDepartments().subscribe(res => {
      this.departments = res.res;
    });
}

  //  FILTER
  applyFilter() {
    this.currentPage = 1;
    this.loadDesignation();
  }

  // PAGINATION
  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex + 1;
    this.loadDesignation();
  }

  //  SORT
  onSort(column: string) {
    if (this.sortBy === column) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = column;
      this.sortOrder = 'asc';
    }
    this.loadDesignation();
  }

  //  POPUP
  openAddDialog() {
    this.newDesignation = {
      designationName: '',
      departmentId: null,
      status: 'Active'
    };

    this.loadDepartments(); 
    this.dialog.open(this.addDialog, { width: '400px' });
  }

  // SAVE
  saveDesignation() {
    const body = {
      designationName: this.newDesignation.designationName,
      departmentId: this.newDesignation.departmentId,
      status: this.newDesignation.status,
      createdBy: 'Admin',
      updatedBy: 'Admin'
    };

    this.designationService.addDesignation(body).subscribe(() => {
      this.dialog.closeAll();
      this.loadDesignation();
    });
  }

  
  openEditDialog(row: any) {
    this.newDesignation = { ...row }; 

  this.loadDepartments(); // load dropdown

   this.dialog.open(this.editDialog, {
  width: '400px',
  maxHeight: 'auto',   
  panelClass: 'custom-dialog'
});
  }

 
  updateDesignation() {
    this.designationService.updateDesignation(this.newDesignation)
      .subscribe(() => {
        this.dialog.closeAll();
        this.loadDesignation();
      });
  }

  // ✅ DELETE
  deleteDesignation(id: number) {
    this.designationService.deleteDesignation(id)
      .subscribe(() => this.loadDesignation());
  }

  // ✅ EXPORT DATA
  getExportData() {
    return this.designations.map(r => ({
      Id: r.designationId,
      Name: r.designationName,
      Department: r.departmentName,
      Status: r.status,
      CreatedBy: r.createdBy,
      ModifiedBy: r.updatedBy
    }));
  }

  // ✅ EXCEL
  exportExcel() {
    const worksheet = XLSX.utils.json_to_sheet(this.getExportData());
    const workbook = { Sheets: { Data: worksheet }, SheetNames: ['Data'] };

    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

    saveAs(new Blob([excelBuffer]), 'Designation.xlsx');
  }

  // ✅ PDF
  exportPDF() {
    const doc = new jsPDF();
    const data = this.getExportData();

    const columns = Object.keys(data[0]);
    const rows = data.map(obj => Object.values(obj));

    autoTable(doc, {
      head: [columns],
      body: rows
    });

    doc.save('Designation.pdf');
  }
}