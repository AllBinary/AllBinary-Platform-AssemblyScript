/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.logic.system.security.crypt.jcehelper
// import org.allbinary.logic.NullUtil

@global export class BaseSecretComposite extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.crypt.jcehelper.BaseSecretComposite";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BaseSecretComposite.jclinitDone) return;
        const jsaved = JThrowable.take(); BaseSecretComposite.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BaseSecretComposite.jclinitDone = true;
        BaseSecretComposite.jclinit_NULL_SECRET_COMPOSITE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_SECRET_COMPOSITE: BaseSecretComposite | null = null;
    static get NULL_SECRET_COMPOSITE(): BaseSecretComposite | null {
        BaseSecretComposite.jclinit();
        return BaseSecretComposite.jv_NULL_SECRET_COMPOSITE;
    }
    static set NULL_SECRET_COMPOSITE(value: BaseSecretComposite | null) {
        BaseSecretComposite.jclinit();
        BaseSecretComposite.jv_NULL_SECRET_COMPOSITE = value;
    }
    static jclinit_NULL_SECRET_COMPOSITE(): void {
        BaseSecretComposite.jv_NULL_SECRET_COMPOSITE = new BaseSecretComposite().jinit_BaseSecretComposite_0();
    }

    jinit_BaseSecretComposite_0(): BaseSecretComposite {
        super.jinit_JObject_0();
        return this;
    }
    

    encrypt(array: StaticArray<i8> | null): StaticArray<i8> | null {
        if (JThrowable.pending !== null) return null;
        return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_BYTE_ARRAY;
    }
    

    decrypt(array: StaticArray<i8> | null): StaticArray<i8> | null {
        if (JThrowable.pending !== null) return null;
        return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_BYTE_ARRAY;
    }
}

