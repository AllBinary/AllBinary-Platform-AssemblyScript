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
// package org.allbinary.game.layer.waypoint
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.layer.NullPathFindingLayer
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.SelectionHudPaintable
// import org.allbinary.graphics.draw.KeyValueDrawString

@global export class WaypointInfoHudPaintable extends SelectionHudPaintable {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.WaypointInfoHudPaintable";
    }
    keyvalueDrawString: KeyValueDrawString | null = null;
    rtsLayerP: PathFindingLayerInterface | null = null;
    textLine2Y: i32 = 0;

    jfields_WaypointInfoHudPaintable(): void {
    
    this.rtsLayerP = NullPathFindingLayer.NULL_PATH_FINDING_LAYER;
    this.textLine2Y = 0;
    }
    

    jinit_WaypointInfoHudPaintable_0(): WaypointInfoHudPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_SelectionHudPaintable_0();
        this.jfields_WaypointInfoHudPaintable();
        { const jt = new KeyValueDrawString().jinit_KeyValueDrawString_2("Owner: ", this.textX); if (JThrowable.pending !== null) return this; this.keyvalueDrawString = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.updateMeasurement(graphics); if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = (this.y + font!.getHeight()); if (JThrowable.pending !== null) return; this.textLine2Y = jt; }; if (JThrowable.pending !== null) return;
    }
    

    updateSelectionInfo(): void {
        if (JThrowable.pending !== null) return;
        let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(this.rtsLayerP);
        this.setName(rtsLayer!.getName()); if (JThrowable.pending !== null) return;
        this.setAnimationInterface(rtsLayer!.getVerticleBuildAnimationInterface()); if (JThrowable.pending !== null) return;
        this.keyvalueDrawString!.update(changetype<NamedInterface | null>(rtsLayer!.getParentLayer())!.getName()); if (JThrowable.pending !== null) return;
    }
    

    setRtsLayer(rtsLayer: RTSLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.rtsLayerP = rtsLayer;
    }
    

    getRtsLayer(): PathFindingLayerInterface | null {
        return this.rtsLayerP;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paint(graphics); if (JThrowable.pending !== null) return;
        this.keyvalueDrawString!.paint(graphics, this.textLine2Y); if (JThrowable.pending !== null) return;
        jnp(this.getAnimationInterface()).paintXY(graphics, this.imageX, this.y); if (JThrowable.pending !== null) return;
    }
}

