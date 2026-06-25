import { Component, inject, type OnInit } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { Header } from "../core/components/header";
import { Footer } from "../core/components/footer";
import { Store } from "@ngrx/store";
import { cartActions } from "./cart/store/cart-actions";

@Component({
    selector: 'app-main-layout',
    template: `
        <app-header />
        <div class="flex-1 container mx-auto">
            <router-outlet />
        </div>
        <app-footer />
    `,
    host: {
        class: 'min-h-screen flex flex-col'
    },
    imports: [RouterOutlet, Header, Footer],
})
export class MainLayout implements OnInit {
    ngOnInit(): void {
        this.store.dispatch(cartActions.load());    
    }
    private readonly store = inject(Store);
    
}