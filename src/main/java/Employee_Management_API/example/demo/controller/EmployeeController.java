package Employee_Management_API.example.demo.controller;
import org.springframework.http.ResponseEntity;
import Employee_Management_API.example.demo.entity.Employee;
import Employee_Management_API.example.demo.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import Employee_Management_API.example.demo.dto.EmployeeDTO;

import java.util.List;

@RestController
@RequestMapping("/employees")
public class EmployeeController {

    @Autowired
    EmployeeService service;

    @PostMapping
    public EmployeeDTO addEmployee(@Valid @RequestBody EmployeeDTO employeeDTO){
        return service.save(employeeDTO);
    }

    @GetMapping
    public List<EmployeeDTO> getAllEmployees(){
        return service.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<EmployeeDTO> getEmployee(@PathVariable Long id) {

        EmployeeDTO employeeDTO = service.getById(id);

        return ResponseEntity.ok(employeeDTO);
    }


    @GetMapping("/search")
    public List<EmployeeDTO> searchEmployee(@RequestParam String name){
        return service.searchByName(name);
    }

    @PutMapping("/{id}")
    public EmployeeDTO updateEmployee(@PathVariable Long id,
                                   @RequestBody EmployeeDTO employeeDTO){

        return service.update(id, employeeDTO);
    }

    @DeleteMapping("/{id}")
    public String deleteEmployee(@PathVariable Long id){

        return service.delete(id);
    }

}