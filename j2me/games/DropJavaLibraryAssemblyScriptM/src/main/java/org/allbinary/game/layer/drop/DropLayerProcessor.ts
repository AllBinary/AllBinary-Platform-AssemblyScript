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
// package org.allbinary.game.layer.drop
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.layer.BasicLayerProcessor
// import org.allbinary.util.BasicArrayList

@global export class DropLayerProcessor extends BasicLayerProcessor {

    jclassName(): string {
        return "org.allbinary.game.layer.drop.DropLayerProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DropLayerProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); DropLayerProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DropLayerProcessor.jclinitDone = true;
        DropLayerProcessor.jclinit_LAYER_PROCESSOR(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_LAYER_PROCESSOR: BasicLayerProcessor | null = null;
    static get LAYER_PROCESSOR(): BasicLayerProcessor | null {
        DropLayerProcessor.jclinit();
        return DropLayerProcessor.jv_LAYER_PROCESSOR;
    }
    static set LAYER_PROCESSOR(value: BasicLayerProcessor | null) {
        DropLayerProcessor.jclinit();
        DropLayerProcessor.jv_LAYER_PROCESSOR = value;
    }
    static jclinit_LAYER_PROCESSOR(): void {
        DropLayerProcessor.jv_LAYER_PROCESSOR = new DropLayerProcessor().jinit_DropLayerProcessor_0();
    }
    

    jinit_DropLayerProcessor_0(): DropLayerProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicLayerProcessor_0();
        return this;
    }
    

    static getInstance(): BasicLayerProcessor | null {
        return DropLayerProcessor.LAYER_PROCESSOR;
    }
    

    process(allBinaryLayerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        let list: BasicArrayList | null = this.getList(); if (JThrowable.pending !== null) return;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return;
        let layerInterface: AllBinaryLayer | null = null;
        let dropLayerInterface: DropLayerInterface | null = null;
        for (let index: i32 = 0; index < size; index++) {
            layerInterface = changetype<AllBinaryLayer | null>(JArrays.get(list!.objectArray, index)); if (JThrowable.pending !== null) return;
            dropLayerInterface = changetype<DropLayerInterface | null>(layerInterface);
            { const jt = changetype<AllBinaryLayer | null>(dropLayerInterface!.getDroppedLayer()); if (JThrowable.pending !== null) return; layerInterface = jt; }; if (JThrowable.pending !== null) return;
            allBinaryLayerManager!.append(layerInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        list!.clear(); if (JThrowable.pending !== null) return;
    }
}

