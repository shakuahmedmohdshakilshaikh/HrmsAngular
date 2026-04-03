import { ChangeDetectorRef, Component, TemplateRef, ViewChild } from '@angular/core';
import { EmployeeService } from '../../service/employeeService';
import { DepartmentService } from '../../service/departmentService';
import { MatDialog } from '@angular/material/dialog';
import { error, log } from 'console';
import { DesignationService } from '../../service/designation-service';
import { RoleService } from '../../service/roleService';
import { first } from 'rxjs';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { MaterialModule } from '../../Material.Module';

@Component({
  selector: 'app-employee',
  imports: [MaterialModule],
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})
export class Employee {
    @ViewChild('addDialog') addDialog!: TemplateRef<any>;
  @ViewChild('editDialog') editDialog!: TemplateRef<any>;

employee: any[] = [];
departments: any[] = [];
designations: any[] = [];
roles: any = [];

displayedColumns = [
  'employeeId',
  'firstName',
  'email',
  'contactNumber',
  'designationName',
  'joiningDate',
   'gender',
   'status',
   'actions'
  // 'birthDate',
  // 'departmentName',
  // 'roleName',
  // 'address',
  // 'about',
  
];

currentPage = 1;
pageSize = 5;
totalRecords = 0;
totalActives = 0;
totalInactives = 0;

searchText = '';
statusFilter = '';
  sortBy = 'firstName' ;
  sortOrder = 'asc';


  newEmployee: any = {
    firstName: '',
    lastName: '',
    email: '',
    joiningDate: null,
    birthDate: null,
    departmentId: null,
    roleId: null,
    designationId: null,
    contactNumber: '',
    address: '',
    gender: '',
    status: 'Active',
    about: '',
    imageFile: null
  }

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private designationService: DesignationService,
    private roleService: RoleService,
    private cd: ChangeDetectorRef,
    public dialog: MatDialog
  ){}

  ngOnInit(){
    this.loadEmployee();
    // this.loadDepartments();
    // this.loadDesignations();
    // this.loadRoles();
  }

  loadEmployee(){
    this.employeeService.getEmployee(
      this.currentPage,
      this.pageSize,
      this.statusFilter,
      this.searchText,
      this.sortBy,
      this.sortOrder
    ).subscribe(
       (res) => {
        this.employee = res.data;
        console.log(res.data);
        this.totalRecords = res.totalRecords;
        this.totalActives  = res.totalActive;
        this.totalInactives = res.totalInactive;
        this.cd.detectChanges();
      }
      // error: (err) =>{
      //   console.error('Error Fetching Employees: ', err);
      // }
    );
  }

    loadDepartments() {
  this.departmentService.getAllDepartments().subscribe(res => {
      this.departments = res.res;
    });
    }

    loadDesignations(){
      this.designationService.getAllDesignations().subscribe(res => {
        this.designations = res.res;
      });
    }

    loadRoles(){
      this.roleService.getAllROles().subscribe(
        res => {
          this.roles = res.res;
          console.log(res.res);
          
        }
      );
    }
    applyFilter(){
      this.currentPage = 1;
      this.loadEmployee();

    }

    onPageChange(event: any){
      this.pageSize = event.pageSize;
      this.currentPage = event.pageIndex + 1;
      this.loadEmployee();
    }

    //  SORT
  onSort(column: string) {
    if (this.sortBy === column) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = column;
      this.sortOrder = 'asc';
    }
    this.loadEmployee();
  }

   openAddDialog() {
    this.newEmployee = {
       firstName: '',
    lastName: '',
    email: '',
    joiningDate: null,
    birthDate: null,
    departmentId: null,
    roleId: null,
    designationId: null,
    contactNumber: '',
    address: '',
    gender: '',
    status: 'Active',
    about: '',
    imageFile: null
     
    };

    this.loadDepartments(); 
    this.loadDesignations();
    this.loadRoles();
    this.dialog.open(this.addDialog, {  width: '600px',
  maxWidth: '90vw',
  panelClass: 'custom-dialog' });
  }

  onFileSelected(event: any) {
  const file = event.target.files[0];

  if (file) {
    this.newEmployee.imageFile = file;
  }
}

saveEmployee() {
  const formData = new FormData();

  formData.append('firstName', this.newEmployee.firstName || '');
  formData.append('lastName', this.newEmployee.lastName || '');
  formData.append('email', this.newEmployee.email || '');
  formData.append('password', this.newEmployee.password || '');
  formData.append('joiningDate', this.newEmployee.joiningDate || '');
  formData.append('birthDate', this.newEmployee.birthDate || '');
  formData.append('departmentId', String(this.newEmployee.departmentId || 0));
  formData.append('roleId', String(this.newEmployee.roleId || 0));
  formData.append('designationId', String(this.newEmployee.designationId || 0));
  formData.append('contactNumber', this.newEmployee.contactNumber || '');
  formData.append('address', this.newEmployee.address || '');
  formData.append('gender', this.newEmployee.gender || '');
  formData.append('status', this.newEmployee.status || 'Active');
  formData.append('about', this.newEmployee.about || '');

  if (this.newEmployee.imageFile) {
    formData.append('imageFile', this.newEmployee.imageFile);
  }

  this.employeeService.addEmployee(formData).subscribe({
    next: () => {
      this.dialog.closeAll();
      this.loadEmployee();
    },
    error: (err) => {
      console.error(err);
    }
  });
}

  openEditDialog(row: any){
    this.newEmployee = { ...row};

    this.loadDepartments();
    this.loadDesignations();
    this.loadRoles();

    this.dialog.open(this.editDialog, {
  width: '600px',
  maxWidth: '90vw',
  panelClass: 'custom-dialog'});
  }

 updateEmployee() {
  const formData = new FormData();

  formData.append('employeeId', this.newEmployee.employeeId);
  formData.append('firstName', this.newEmployee.firstName || '');
  formData.append('lastName', this.newEmployee.lastName || '');
  formData.append('email', this.newEmployee.email || '');
  formData.append('password', this.newEmployee.password || '');
  // formData.append('joiningDate', this.newEmployee.joiningDate || '');
  formData.append('birthDate', this.newEmployee.birthDate || '');
  formData.append('departmentId', this.newEmployee.departmentId);
  formData.append('roleId', this.newEmployee.roleId);
  formData.append('designationId', this.newEmployee.designationId);
  formData.append('contactNumber', this.newEmployee.contactNumber || '');
  // formData.append('address', this.newEmployee.address || '');
  // formData.append('gender', this.newEmployee.gender || '');
  formData.append('status', this.newEmployee.status || '');
  // formData.append('about', this.newEmployee.about || '');

  if (this.newEmployee.imageFile) {
    formData.append('imageFile', this.newEmployee.imageFile);
  }

  this.employeeService.updateEmployee(formData).subscribe({
    next: () => {
      this.dialog.closeAll();
      this.loadEmployee();
    },
    error: (err) => {
      console.error('Update Error:', err);
      console.log(err.error);
    }
  });
}

  deleteEmployee(id: number){
      this.employeeService.deleteEmployee(id).subscribe(() => {
        this.loadEmployee();
      });
    }

    getExportData() {
    return this.employee.map( (r) => ({
      Id: r.employeeId,
      Name: r.firstName + ' ' + r.lastName,
      Department: r.departmentName,
      Email: r.email,
      ContactNumber: r.contactNumber,
      JoiningDate: r.joiningDate,
      BirthDate: r.birthDate,
      Role: r.roleName,
      Designation: r.designationName,
      Address: r.address,
      Gender: r.gender,
      Status: r.status,
      About: r.about
      
    }));

  }
  
  exportExcel() {
      const worksheet = XLSX.utils.json_to_sheet(this.getExportData());
      const workbook = { Sheets: { Data: worksheet }, SheetNames: ['Data'] };
  
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  
      saveAs(new Blob([excelBuffer]), 'Designation.xlsx');
    }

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
