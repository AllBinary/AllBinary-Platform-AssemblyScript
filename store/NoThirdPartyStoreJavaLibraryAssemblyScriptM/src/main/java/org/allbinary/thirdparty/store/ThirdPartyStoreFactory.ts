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
// package org.allbinary.thirdparty.store

@global export class ThirdPartyStoreFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.thirdparty.store.ThirdPartyStoreFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ThirdPartyStoreFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ThirdPartyStoreFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ThirdPartyStoreFactory.jclinitDone = true;
        ThirdPartyStoreFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: NoThirdPartyStore | null = null;
    static get instance(): NoThirdPartyStore | null {
        ThirdPartyStoreFactory.jclinit();
        return ThirdPartyStoreFactory.jv_instance;
    }
    static set instance(value: NoThirdPartyStore | null) {
        ThirdPartyStoreFactory.jclinit();
        ThirdPartyStoreFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        ThirdPartyStoreFactory.jv_instance = new NoThirdPartyStore().jinit_NoThirdPartyStore_0();
    }
    

    static getInstance(): ThirdPartyStore | null {
        return ThirdPartyStoreFactory.instance;
    }
    

    jinit_ThirdPartyStoreFactory_0(): ThirdPartyStoreFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

