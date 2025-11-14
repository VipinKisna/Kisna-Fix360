import { Provider } from "@angular/core";
import { BsModalService } from "ngx-bootstrap/modal";
import { BeforeLoginComplaintService } from "./services/complaint.service";
import { SweetAlertService } from "src/app/shared/ui/services/sweet-alert.service";

export const ProviderList: Provider[] = [
    BsModalService,
    BeforeLoginComplaintService,
    SweetAlertService
];
