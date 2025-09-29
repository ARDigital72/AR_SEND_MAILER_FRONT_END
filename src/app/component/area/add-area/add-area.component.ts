import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AreaService } from 'src/app/services/area/area.service';

@Component({
  selector: 'app-add-area',
  templateUrl: './add-area.component.html',
  styleUrls: ['./add-area.component.scss']
})
export class AddAreaComponent {
  areaForm: FormGroup;

  constructor(private areaServices:AreaService,private route:Router,private fb: FormBuilder) {
    this.areaForm = this.fb.group({
      areas: this.fb.array([this.createArea()])
    });
  }

  get areas() {
    return this.areaForm.get('areas') as FormArray;
  }

  createArea(): FormGroup {
    return this.fb.group({
      city_name: ['', Validators.required],
      state_name: ['', Validators.required]
    });
  }

  addArea() {
    this.areas.insert(0,this.createArea());
  }

  removeArea(index: number) {
    this.areas.removeAt(index);
  }

  onSubmit() {
    if(this.areaForm.valid){
      this.areaServices.MultiAddArea(this.areaForm.value).subscribe({
      next: (result: any) => {
        this.route.navigateByUrl('/area')
      },
      error: (err) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("please try again!");
        }
      }
    });
    }else{
      this.areaForm.markAllAsTouched();
    }


  }
}