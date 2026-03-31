import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { MaterialModule } from '../../Material.Module';
import { RoleService } from '../../service/roleService';
import { PageEvent } from '@angular/material/paginator';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-role',
  imports: [MaterialModule],
  templateUrl: './role.html',
  styleUrl: './role.scss',
})

export class Role implements OnInit {

  @ViewChild('editDialog') editDialog!: TemplateRef<any>;
  @ViewChild('addDialog') addDialog!: TemplateRef<any>;

  roles: any[] = [];
  allRoles: any[] = [];

  displayedColumns: string[] = [
    'id',
    'name',
    'status',
    'createdBy',
    'updatedBy',
    'actions'
  ];

  currentPage = 1;
  pageSize = 5;
  totalPages = 0;
  totalRecords = 0;

  statusFilter: string = '';
  searchText: string = '';
  sortBy: string = 'RoleName';
  sortOrder: string = 'asc';

  newRole: any = {
    roleName: '',
    status: 'Active'
  };

  constructor(
    private roleService: RoleService,
    private cd: ChangeDetectorRef,
    public dialog: MatDialog
  ) {}

  ngOnInit() {
    this.loadRoles();
  }

  
  loadRoles() {
    this.roleService.getRoles(
      this.currentPage,
      this.pageSize,
      this.statusFilter,
      this.searchText,
      this.sortBy,
      this.sortOrder
    ).subscribe({
      next: (res: any) => {
        console.log('API Response:', res);

        if (res.success) {
          this.roles = res.data.data;
          this.allRoles = res.data.data;
          this.totalPages = res.data.totalPages;
          this.totalRecords = res.data.totalRecords;
        }

        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }


  applyFilter() {
    this.currentPage = 1;
    this.loadRoles();
  }

  
  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex + 1;
    this.loadRoles();
  }

  changePage(page: number) {
    this.currentPage = page;
    this.loadRoles();
  }

 
  onSort(column: string) {
    if (this.sortBy === column) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = column;
      this.sortOrder = 'asc';
    }

    this.loadRoles();
  }

 
  openAddDialog() {
    this.newRole = {
      roleName: '',
      status: 'Active'
    };

    this.dialog.open(this.addDialog, {
      width: '400px'
    });
  }

  saveRole() {
    const body = {
      roleName: this.newRole.roleName,
      status: this.newRole.status,
      createdBy: 'Admin',
      updatedBy: 'Admin'
    };

    this.roleService.addRole(body).subscribe(() => {
      this.dialog.closeAll();
      this.loadRoles();
    });
  }

  
  openEditDialog(row: any) {
    this.dialog.open(this.editDialog, {
      width: '400px',
      data: { ...row }
    });
  }

  updateRole(data: any) {
    this.roleService.updateRole(data).subscribe(() => {
      this.dialog.closeAll();
      this.loadRoles();
    });
  }

  
  deleteRole(id: number) {
    this.roleService.deleteRole(id).subscribe(() => {
      this.loadRoles();
    });
  }

 
  getExportData() {
    return this.roles.map(r => ({
      Id: r.roleId,
      Name: r.roleName,
      Status: r.status,
      CreatedBy: r.createdBy,
      ModifiedBy: r.updatedBy
    }));
  }

  exportExcel() {
    const data = this.getExportData();

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = {
      Sheets: { Roles: worksheet },
      SheetNames: ['Roles']
    };

    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    const blob = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });

    FileSaver.saveAs(blob, 'Roles.xlsx');
  }

  exportPDF() {
    const doc = new jsPDF();

    const data = this.getExportData();

    if (data.length > 0) {
      const columns = Object.keys(data[0]);
      const rows = data.map(obj => Object.values(obj));

      autoTable(doc, {
        head: [columns],
        body: rows
      });
    }

    doc.save('Roles.pdf');
  }
}

