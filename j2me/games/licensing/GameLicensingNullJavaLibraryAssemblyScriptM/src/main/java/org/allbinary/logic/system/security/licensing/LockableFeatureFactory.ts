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
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class LockableFeatureFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.LockableFeatureFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LockableFeatureFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); LockableFeatureFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LockableFeatureFactory.jclinitDone = true;
        LockableFeatureFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LockableFeatureFactory | null = null;
    static get instance(): LockableFeatureFactory | null {
        LockableFeatureFactory.jclinit();
        return LockableFeatureFactory.jv_instance;
    }
    static set instance(value: LockableFeatureFactory | null) {
        LockableFeatureFactory.jclinit();
        LockableFeatureFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        LockableFeatureFactory.jv_instance = new LockableFeatureFactory().jinit_LockableFeatureFactory_0();
    }
    list: BasicArrayList | null = null;

    jfields_LockableFeatureFactory(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }

    jinit_LockableFeatureFactory_0(): LockableFeatureFactory {
        super.jinit_JObject_0();
        this.jfields_LockableFeatureFactory();
        return this;
    }
    

    static getInstance(): LockableFeatureFactory | null {
        return LockableFeatureFactory.instance;
    }
    

    getList(): BasicArrayList | null {
        return this.list;
    }
}

