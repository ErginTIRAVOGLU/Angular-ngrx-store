import { ChangeDetectionStrategy, Component, inject, type OnInit } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { Store } from "@ngrx/store";
import { LucideAngularModule, Mail, MapPin, Phone, User } from 'lucide-angular';
import { MyStorage } from "../../shared/services/storage";
import { profileActions } from "./store/profile-actions";
import { profileFeature } from "./store/profile-feature";
import { authFeatures } from "../../shared/store/auth-feature";

@Component({
    selector: 'app-profile',
    imports : [LucideAngularModule],
    templateUrl: 'profile.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class ProfilePage implements OnInit {
  protected readonly icons = { Mail, Phone, User, MapPin };
  private readonly store = inject(Store);
  private readonly storage = inject(MyStorage);
  protected readonly profile = toSignal(this.store.select(profileFeature.selectProfile));
  protected readonly loading = toSignal(this.store.select(profileFeature.selectLoading));
  protected readonly userId = toSignal(this.store.select(authFeatures.selectUserId));

  ngOnInit(): void {
    const userId = this.userId() || this.storage.getUserId();
    if (userId) {
      this.store.dispatch(profileActions.load({ userId }));
    }
  }
}