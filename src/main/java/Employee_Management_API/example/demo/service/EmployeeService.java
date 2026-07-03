package Employee_Management_API.example.demo.service;
import Employee_Management_API.example.demo.exception.ResourceNotFoundException;
import Employee_Management_API.example.demo.entity.Employee;
import Employee_Management_API.example.demo.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import Employee_Management_API.example.demo.dto.EmployeeDTO;
import java.util.List;

@Service
public class EmployeeService {

    @Autowired
    EmployeeRepository repository;

    public EmployeeDTO save(EmployeeDTO dto){

        Employee employee = new Employee();

        employee.setName(dto.getName());
        employee.setEmail(dto.getEmail());
        employee.setDepartment(dto.getDepartment());
        employee.setSalary(dto.getSalary());

        Employee saved = repository.save(employee);

        dto.setId(saved.getId());

        return dto;
    }

    public List<EmployeeDTO> getAll(){

        List<Employee> employees = repository.findAll();

        return employees.stream().map(emp ->

                new EmployeeDTO(
                        emp.getId(),
                        emp.getName(),
                        emp.getEmail(),
                        emp.getDepartment(),
                        emp.getSalary()
                )

        ).toList();
    }
    public EmployeeDTO getById(Long id){

        Employee employee = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found with id : " + id));

        EmployeeDTO dto = new EmployeeDTO();

        dto.setId(employee.getId());
        dto.setName(employee.getName());
        dto.setEmail(employee.getEmail());
        dto.setDepartment(employee.getDepartment());
        dto.setSalary(employee.getSalary());

        return dto;
    }

    public List<EmployeeDTO> searchByName(String name){

        return repository.findByNameContainingIgnoreCase(name)
                .stream()
                .map(emp -> new EmployeeDTO(
                        emp.getId(),
                        emp.getName(),
                        emp.getEmail(),
                        emp.getDepartment(),
                        emp.getSalary()
                ))
                .toList();
    }
    public EmployeeDTO update(Long id, EmployeeDTO dto){

        Employee employee = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employee not found with id : " + id));

        employee.setName(dto.getName());
        employee.setEmail(dto.getEmail());
        employee.setDepartment(dto.getDepartment());
        employee.setSalary(dto.getSalary());

        Employee updated = repository.save(employee);

        return new EmployeeDTO(
                updated.getId(),
                updated.getName(),
                updated.getEmail(),
                updated.getDepartment(),
                updated.getSalary()
        );
    }


    public String delete(Long id){
        repository.deleteById(id);
        return "Employee Deleted Successfully";
    }

}