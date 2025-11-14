export class ProblemResponse {
    CategoryId: number;            
    Category: string;              
    Departments: any | null;      
    DepartmentIdList: number[];   
    AvailableCategories: any[];   
    AvailableDepartments: any[];  
    Id: number;                   
    CustomProperties: Record<string, any>; 
  }