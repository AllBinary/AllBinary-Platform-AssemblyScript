/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.input.form
// import org.allbinary.game.input.LayerPositionFinderInterface
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory

@global export class NullRTSGameLayerPositionFinder extends JObject implements LayerPositionFinderInterface {

    jclassName(): string {
        return "org.allbinary.game.input.form.NullRTSGameLayerPositionFinder";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullRTSGameLayerPositionFinder.jclinitDone) return;
        const jsaved = JThrowable.take(); NullRTSGameLayerPositionFinder.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullRTSGameLayerPositionFinder.jclinitDone = true;
        NullRTSGameLayerPositionFinder.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: NullRTSGameLayerPositionFinder | null = null;
    static get instance(): NullRTSGameLayerPositionFinder | null {
        NullRTSGameLayerPositionFinder.jclinit();
        return NullRTSGameLayerPositionFinder.jv_instance;
    }
    static set instance(value: NullRTSGameLayerPositionFinder | null) {
        NullRTSGameLayerPositionFinder.jclinit();
        NullRTSGameLayerPositionFinder.jv_instance = value;
    }
    static jclinit_instance(): void {
        NullRTSGameLayerPositionFinder.jv_instance = new NullRTSGameLayerPositionFinder().jinit_NullRTSGameLayerPositionFinder_0();
    }
    

    static getInstance(): NullRTSGameLayerPositionFinder | null {
        return NullRTSGameLayerPositionFinder.instance;
    }
    

    jinit_NullRTSGameLayerPositionFinder_0(): NullRTSGameLayerPositionFinder {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    getLayerInterface(geographicMapCellPosition: GeographicMapCellPosition | null): AllBinaryLayer | null {
        if (JThrowable.pending !== null) return null;
        let layerInterface: AllBinaryLayer | null = jnp<DropCellPositionHistory | null>(DropCellPositionHistory.getInstance()).getLayerInterface(geographicMapCellPosition); if (JThrowable.pending !== null) return null;
        return layerInterface;
    }
}

