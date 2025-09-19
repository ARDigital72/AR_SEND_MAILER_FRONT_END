import { Component, OnInit } from '@angular/core';
import { TagsService } from 'src/app/services/tags/tags.service';

@Component({
  selector: 'app-tags',
  templateUrl: './tags.component.html',
  styleUrls: ['./tags.component.scss']
})
export class TagsComponent implements OnInit {
  expandedRows: { [key: string]: boolean } = {};
  AllTagsList: any
  newTag: any = {
    tags_name: '',
    tags_color: '#000000'
  };
  displayAddDialog: boolean = false;
  constructor(private tagsServices: TagsService) { }
  ngOnInit(): void {
    this.getTags()
  }

  getTags() {
    this.tagsServices.gettags().subscribe({
      next: (result: any) => {
        this.AllTagsList = result.data
      },
      error: (err) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("please try again!");
        }
      }
    });
  }

  openAddDialog() {
    this.newTag = { tags_name: '', tags_color: '#000000' }; // reset form
    this.displayAddDialog = true;
  }

  addTag() {
    if (!this.newTag.tags_name) {
      alert("Please Enter Tag Name")
      return;
    }

    this.tagsServices.AddTags(this.newTag).subscribe({
      next: (result: any) => {
        this.getTags()
        this.displayAddDialog = false
      },
      error: (err: any) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("please try again!");
          this.displayAddDialog = false
        }
        this.getTags();
      }
    });
  }

  deleteTag(tag: any) {
    console.log('tag', tag)
    this.tagsServices.DeleteTag({ id: tag._id }).subscribe({
      next: (result: any) => {
        this.getTags()
      },
      error: (err) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("please try again!");
        }
      }
    });
  }
  
  onEditRow(tag: any) {
    this.expandedRows = {};
    this.expandedRows[tag._id] = true;
  }

  onCloseRow(tag: any) {
    delete this.expandedRows[tag._id];
  }

  updateTag(tag: any) {
    let Data = {
      id: tag._id,
      tags_name: tag.tags_name,
      tags_color: tag.tags_color,
      assign_to: tag.tag_assign
    }

    this.tagsServices.UpdateTag(Data).subscribe({
      next: (result: any) => {
        this.getTags()
      },
      error: (err) => {
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert("please try again!");
        }
        this.getTags();
      }
    });

    this.onCloseRow(tag);
  }
}
