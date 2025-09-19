import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-area',
  templateUrl: './add-area.component.html',
  styleUrls: ['./add-area.component.scss']
})
export class AddAreaComponent {
  areaForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.areaForm = this.fb.group({
      areas: this.fb.array([this.createArea()])
    });
  }

  get areas() {
    return this.areaForm.get('areas') as FormArray;
  }

  createArea(): FormGroup {
    return this.fb.group({
      cityName: ['', Validators.required],
      stateName: ['', Validators.required]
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
      console.log(this.areaForm.value);
    }else{
      this.areaForm.markAllAsTouched();
    }


  }
}