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
// package org.allbinary.game.layer.pickup
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class CountedPickedUpLayerInterfaceFactoryPool extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.pickup.CountedPickedUpLayerInterfaceFactoryPool";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CountedPickedUpLayerInterfaceFactoryPool.jclinitDone) return;
        const jsaved = JThrowable.take(); CountedPickedUpLayerInterfaceFactoryPool.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CountedPickedUpLayerInterfaceFactoryPool.jclinitDone = true;
        CountedPickedUpLayerInterfaceFactoryPool.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: CountedPickedUpLayerInterfaceFactoryPool | null = null;
    static get SINGLETON(): CountedPickedUpLayerInterfaceFactoryPool | null {
        CountedPickedUpLayerInterfaceFactoryPool.jclinit();
        return CountedPickedUpLayerInterfaceFactoryPool.jv_SINGLETON;
    }
    static set SINGLETON(value: CountedPickedUpLayerInterfaceFactoryPool | null) {
        CountedPickedUpLayerInterfaceFactoryPool.jclinit();
        CountedPickedUpLayerInterfaceFactoryPool.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        CountedPickedUpLayerInterfaceFactoryPool.jv_SINGLETON = new CountedPickedUpLayerInterfaceFactoryPool().jinit_CountedPickedUpLayerInterfaceFactoryPool_0();
    }
    list: BasicArrayList | null = null;

    jfields_CountedPickedUpLayerInterfaceFactoryPool(): void {
    
    }
    

    jinit_CountedPickedUpLayerInterfaceFactoryPool_0(): CountedPickedUpLayerInterfaceFactoryPool {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_CountedPickedUpLayerInterfaceFactoryPool();
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.list = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getList(): BasicArrayList | null {
        return this.list;
    }
    

    static getInstance(): CountedPickedUpLayerInterfaceFactoryPool | null {
        return CountedPickedUpLayerInterfaceFactoryPool.SINGLETON;
    }
    

    static init(): void {
        if (JThrowable.pending !== null) return;
        { const jt = new CountedPickedUpLayerInterfaceFactoryPool().jinit_CountedPickedUpLayerInterfaceFactoryPool_0(); if (JThrowable.pending !== null) return; CountedPickedUpLayerInterfaceFactoryPool.SINGLETON = jt; }; if (JThrowable.pending !== null) return;
    }
}

