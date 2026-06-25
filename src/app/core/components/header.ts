import { Component, inject } from "@angular/core";
import { Button } from "../../shared/components/button";
import { RouterLink } from "@angular/router";
import { LogOut, LucideAngularModule, ShoppingCart, User } from 'lucide-angular';
import { Store } from "@ngrx/store";
import { toSignal } from "@angular/core/rxjs-interop";
import { authActions } from "../../shared/store/auth-actions";
import { cartFeature } from "../../pages/cart/store/cart-feature";

@Component({
    selector: 'app-header',
    imports: [Button, RouterLink, LucideAngularModule],
    templateUrl: 'header.html'
})

export class Header {
    protected readonly icons = { LogOut, User, ShoppingCart }
    private readonly store = inject(Store);
    protected readonly cartItemCount = toSignal(this.store.select(cartFeature.selectCartCount), {
        initialValue: 0,
    });

    protected logout() {
        this.store.dispatch(authActions.logout());
    }
}