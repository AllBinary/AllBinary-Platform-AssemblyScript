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
// package org.allbinary.game.tracking
// import org.allbinary.layer.AllBinaryLayerCircularPool

@global export class GenericTrackingLayerCircularStaticPool extends AllBinaryLayerCircularPool {

    jclassName(): string {
        return "org.allbinary.game.tracking.GenericTrackingLayerCircularStaticPool";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GenericTrackingLayerCircularStaticPool.jclinitDone) return;
        const jsaved = JThrowable.take(); GenericTrackingLayerCircularStaticPool.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GenericTrackingLayerCircularStaticPool.jclinitDone = true;
        GenericTrackingLayerCircularStaticPool.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: GenericTrackingLayerCircularStaticPool | null = null;
    static get SINGLETON(): GenericTrackingLayerCircularStaticPool | null {
        GenericTrackingLayerCircularStaticPool.jclinit();
        return GenericTrackingLayerCircularStaticPool.jv_SINGLETON;
    }
    static set SINGLETON(value: GenericTrackingLayerCircularStaticPool | null) {
        GenericTrackingLayerCircularStaticPool.jclinit();
        GenericTrackingLayerCircularStaticPool.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        GenericTrackingLayerCircularStaticPool.jv_SINGLETON = new GenericTrackingLayerCircularStaticPool().jinit_GenericTrackingLayerCircularStaticPool_0();
    }
    

    jinit_GenericTrackingLayerCircularStaticPool_0(): GenericTrackingLayerCircularStaticPool {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryLayerCircularPool_0();
        return this;
    }
    

    static getInstance(): GenericTrackingLayerCircularStaticPool | null {
        return GenericTrackingLayerCircularStaticPool.SINGLETON;
    }
}

