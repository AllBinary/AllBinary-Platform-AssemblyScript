/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// import org.allbinary.game.layer.waypoint.WaypointCellPositionHistory
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory

@global export class AdvancedRTSGameLayerPositionFinder extends JObject implements LayerPositionFinderInterface {

    jclassName(): string {
        return "org.allbinary.game.input.form.AdvancedRTSGameLayerPositionFinder";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AdvancedRTSGameLayerPositionFinder.jclinitDone) return;
        const jsaved = JThrowable.take(); AdvancedRTSGameLayerPositionFinder.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AdvancedRTSGameLayerPositionFinder.jclinitDone = true;
        AdvancedRTSGameLayerPositionFinder.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AdvancedRTSGameLayerPositionFinder | null = null;
    static get instance(): AdvancedRTSGameLayerPositionFinder | null {
        AdvancedRTSGameLayerPositionFinder.jclinit();
        return AdvancedRTSGameLayerPositionFinder.jv_instance;
    }
    static set instance(value: AdvancedRTSGameLayerPositionFinder | null) {
        AdvancedRTSGameLayerPositionFinder.jclinit();
        AdvancedRTSGameLayerPositionFinder.jv_instance = value;
    }
    static jclinit_instance(): void {
        AdvancedRTSGameLayerPositionFinder.jv_instance = new AdvancedRTSGameLayerPositionFinder().jinit_AdvancedRTSGameLayerPositionFinder_0();
    }
    

    static getInstance(): AdvancedRTSGameLayerPositionFinder | null {
        return AdvancedRTSGameLayerPositionFinder.instance;
    }
    

    jinit_AdvancedRTSGameLayerPositionFinder_0(): AdvancedRTSGameLayerPositionFinder {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    getLayerInterface(geographicMapCellPosition: GeographicMapCellPosition | null): AllBinaryLayer | null {
        if (JThrowable.pending !== null) return null;
        let layerInterface: AllBinaryLayer | null = jnp<DropCellPositionHistory | null>(DropCellPositionHistory.getInstance()).getLayerInterface(geographicMapCellPosition); if (JThrowable.pending !== null) return null;
        if (layerInterface == AllBinaryLayer.NULL_ALLBINARY_LAYER) {
            { const jt = jnp<WaypointCellPositionHistory | null>(WaypointCellPositionHistory.getInstance()).getLayerInterface(geographicMapCellPosition); if (JThrowable.pending !== null) return null; layerInterface = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return layerInterface;
    }
}

