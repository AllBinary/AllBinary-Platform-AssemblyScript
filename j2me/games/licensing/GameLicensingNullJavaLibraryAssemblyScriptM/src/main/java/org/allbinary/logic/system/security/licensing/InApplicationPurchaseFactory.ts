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
// package org.allbinary.logic.system.security.licensing
// import org.allbinary.logic.string.StringUtil

@global export class InApplicationPurchaseFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.InApplicationPurchaseFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (InApplicationPurchaseFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); InApplicationPurchaseFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        InApplicationPurchaseFactory.jclinitDone = true;
        InApplicationPurchaseFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: InApplicationPurchaseFactory | null = null;
    static get instance(): InApplicationPurchaseFactory | null {
        InApplicationPurchaseFactory.jclinit();
        return InApplicationPurchaseFactory.jv_instance;
    }
    static set instance(value: InApplicationPurchaseFactory | null) {
        InApplicationPurchaseFactory.jclinit();
        InApplicationPurchaseFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        InApplicationPurchaseFactory.jv_instance = new InApplicationPurchaseFactory().jinit_InApplicationPurchaseFactory_0();
    }
    

    static getInstance(): InApplicationPurchaseFactory | null {
        return InApplicationPurchaseFactory.instance;
    }
    

    jinit_InApplicationPurchaseFactory_0(): InApplicationPurchaseFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    init(anyType: Object | null, stateObject: Object | null): void {
    }
    

    onCreate(anyType: Object | null, stateObject: Object | null): void {
    }
    

    onStart(): void {
    }
    

    onResult(requestCode: i32, resultCode: i32, data: Object | null): void {
    }
    

    onSaveState(anyType: Object | null): void {
    }
    

    onStop(): void {
    }
    

    onDestroy(): void {
    }
    

    purchase(lockableFeature: LockableFeature | null): void {
    }
    

    isPurchased(lockableFeature: LockableFeature | null): bool {
        return false;
    }
    

    add(lockableFeature: LockableFeature | null): void {
    }
    

    getUserName(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    isEnabled(): bool {
        return false;
    }
}

