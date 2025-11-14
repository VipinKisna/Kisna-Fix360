import { Observable } from "rxjs";
import { BaseResponseModel } from "src/app/core/models/base-response.model";
import { Inject, Injectable } from "@angular/core";
import { HTTP_SERVICE, HttpInterface } from "src/app/shared/common/http.interface";
import { Api } from "../constants/api.const";

@Injectable({
    providedIn: 'root'
})
export class BeforeLoginComplaintService {
    constructor(@Inject(HTTP_SERVICE) private _httpService: HttpInterface) { }

    createComplaint(formData: FormData): Observable<BaseResponseModel<string>> {
        if (!formData) {
            throw 'user details are empty';
        }

        return this._httpService.post<BaseResponseModel<string>>(Api.CREATE_COMPLAINT, formData);
    };
}