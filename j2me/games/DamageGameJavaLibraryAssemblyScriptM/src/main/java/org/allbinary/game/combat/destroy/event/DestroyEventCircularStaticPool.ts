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
// package org.allbinary.game.combat.destroy.event
// import org.allbinary.game.displayable.canvas.AllBinaryGameCanvas
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.logic.util.event.AllBinaryEventCircularPool

@global export class DestroyEventCircularStaticPool extends JObject {

    jclassName(): string {
        return "org.allbinary.game.combat.destroy.event.DestroyEventCircularStaticPool";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DestroyEventCircularStaticPool.jclinitDone) return;
        const jsaved = JThrowable.take(); DestroyEventCircularStaticPool.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DestroyEventCircularStaticPool.jclinitDone = true;
        DestroyEventCircularStaticPool.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DestroyEventCircularStaticPool | null = null;
    static get instance(): DestroyEventCircularStaticPool | null {
        DestroyEventCircularStaticPool.jclinit();
        return DestroyEventCircularStaticPool.jv_instance;
    }
    static set instance(value: DestroyEventCircularStaticPool | null) {
        DestroyEventCircularStaticPool.jclinit();
        DestroyEventCircularStaticPool.jv_instance = value;
    }
    static jclinit_instance(): void {
        DestroyEventCircularStaticPool.jv_instance = new DestroyEventCircularStaticPool().jinit_DestroyEventCircularStaticPool_0();
    }
    EVENT_POOL: AllBinaryEventCircularPool | null = null;

    jfields_DestroyEventCircularStaticPool(): void {
    this.EVENT_POOL = new AllBinaryEventCircularPool().jinit_AllBinaryEventCircularPool_1(20);
    }
    

    static getInstance(): DestroyEventCircularStaticPool | null {
        return DestroyEventCircularStaticPool.instance;
    }
    

    jinit_DestroyEventCircularStaticPool_0(): DestroyEventCircularStaticPool {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_DestroyEventCircularStaticPool();
        return this;
    }
    

    init(combatGameCanvas: AllBinaryGameCanvas | null): void {
        if (JThrowable.pending !== null) return;
        this.EVENT_POOL!.initAllBinaryEventCircularPool(new DestroyEventFactory().jinit_DestroyEventFactory_1(combatGameCanvas)); if (JThrowable.pending !== null) return;
    }
    

    getInstanceForLayer(layerInterface: AllBinaryLayer | null): DestroyedEvent | null {
        if (JThrowable.pending !== null) return null;
        let destroyedEvent: DestroyedEvent | null = changetype<DestroyedEvent | null>(this.EVENT_POOL!.getNextInstance()); if (JThrowable.pending !== null) return null;
        destroyedEvent!.setLayerInterfaceForCircularStaticPool(layerInterface); if (JThrowable.pending !== null) return null;
        return destroyedEvent;
    }
}

