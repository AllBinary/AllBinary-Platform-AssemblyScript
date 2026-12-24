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
// package org.allbinary.game.input
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory

@global export class RTSGameLayerPositionFinder extends JObject implements LayerPositionFinderInterface {

    jclassName(): string {
        return "org.allbinary.game.input.RTSGameLayerPositionFinder";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RTSGameLayerPositionFinder.jclinitDone) return;
        const jsaved = JThrowable.take(); RTSGameLayerPositionFinder.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RTSGameLayerPositionFinder.jclinitDone = true;
        RTSGameLayerPositionFinder.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: RTSGameLayerPositionFinder | null = null;
    static get instance(): RTSGameLayerPositionFinder | null {
        RTSGameLayerPositionFinder.jclinit();
        return RTSGameLayerPositionFinder.jv_instance;
    }
    static set instance(value: RTSGameLayerPositionFinder | null) {
        RTSGameLayerPositionFinder.jclinit();
        RTSGameLayerPositionFinder.jv_instance = value;
    }
    static jclinit_instance(): void {
        RTSGameLayerPositionFinder.jv_instance = new RTSGameLayerPositionFinder().jinit_RTSGameLayerPositionFinder_0();
    }
    

    static getInstance(): RTSGameLayerPositionFinder | null {
        return RTSGameLayerPositionFinder.instance;
    }
    

    jinit_RTSGameLayerPositionFinder_0(): RTSGameLayerPositionFinder {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    getLayerInterface(geographicMapCellPosition: GeographicMapCellPosition | null): AllBinaryLayer | null {
        if (JThrowable.pending !== null) return null;
        return jnp<DropCellPositionHistory | null>(DropCellPositionHistory.getInstance()).getLayerInterface(geographicMapCellPosition);
    }
}

