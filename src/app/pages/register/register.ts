import { Component, inject, signal } from "@angular/core";
import { Button } from "../../shared/components/button";
import { RouterLink } from "@angular/router";
import { FormErrors } from "../../shared/components/form-errors";
import { form, minLength, required, validate, FormField } from "@angular/forms/signals";
import { registerSchema } from "./register-schema";
import { Store } from "@ngrx/store";
import { toSignal } from "@angular/core/rxjs-interop";
import { authFeatures } from "../../shared/store/auth-feature";
import { authActions } from "../../shared/store/auth-actions";

@Component({
    selector: 'app-register',
    imports: [Button, FormField, RouterLink, FormErrors],
    templateUrl: './register.html',
    host: {
        class: 'min-h-screen flex items-center justify-center bg-slate-100 p-4'
    }
})

export class RegisterPage {
    registerModel = signal({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    registerForm = form(this.registerModel, registerSchema)

     private readonly store = inject(Store);
    protected readonly isLoading = toSignal(this.store.select(authFeatures.selectIsLoading));
    
    onSubmit(event: Event) {
        event.preventDefault();
        if (this.registerForm().valid()) {
            console.log('Registration submitted:', this.registerForm().value());
            const id = Date.now(); // Simple ID generation for demo purposes
            const { confirmPassword, ...rest}= this.registerForm().value();
            const registerRequest = { id, ...rest };
            this.store.dispatch(authActions.register(registerRequest));    
        } else {
            console.log('Registration form is invalid');
        }
    }

}