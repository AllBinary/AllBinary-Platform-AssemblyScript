/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.game.input
// import org.allbinary.logic.NullUtil

@global export class PlatformKeyFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.PlatformKeyFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PlatformKeyFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); PlatformKeyFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PlatformKeyFactory.jclinitDone = true;
        PlatformKeyFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        PlatformKeyFactory.jclinit();
        return PlatformKeyFactory.jv_instance;
    }
    static set instance(value: Object | null) {
        PlatformKeyFactory.jclinit();
        PlatformKeyFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        PlatformKeyFactory.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }

    jinit_PlatformKeyFactory_0(): PlatformKeyFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): PlatformKeyFactory | null {
        if (JThrowable.pending !== null) return null;
        if (PlatformKeyFactory.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new PlatformKeyFactory().jinit_PlatformKeyFactory_0(); if (JThrowable.pending !== null) return null; PlatformKeyFactory.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<PlatformKeyFactory | null>(PlatformKeyFactory.instance);
    }
    

    getString(keyCode: i32): string | null {
        if (JThrowable.pending !== null) return null;
        return J2MEGameKey.getString(keyCode);
    }
    

    isSubmission(input: Input | null): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<J2MEKeyFactory | null>(J2MEKeyFactory.getInstance()).isSubmission(input);
    }
    

    isDelete(input: Input | null): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<J2MEKeyFactory | null>(J2MEKeyFactory.getInstance()).isDelete(input);
    }
    

    isBackSpace(input: Input | null): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<J2MEKeyFactory | null>(J2MEKeyFactory.getInstance()).isBackSpace(input);
    }
    

    isLeft(input: Input | null): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<J2MEKeyFactory | null>(J2MEKeyFactory.getInstance()).isLeft(input);
    }
    

    isRight(input: Input | null): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<J2MEKeyFactory | null>(J2MEKeyFactory.getInstance()).isRight(input);
    }
    

    isUp(input: Input | null): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<J2MEKeyFactory | null>(J2MEKeyFactory.getInstance()).isUp(input);
    }
    

    isDown(input: Input | null): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<J2MEKeyFactory | null>(J2MEKeyFactory.getInstance()).isDown(input);
    }
    

    isEnter(input: Input | null): bool {
        if (JThrowable.pending !== null) return false;
        return jnp<J2MEKeyFactory | null>(J2MEKeyFactory.getInstance()).isEnter(input);
    }
}

