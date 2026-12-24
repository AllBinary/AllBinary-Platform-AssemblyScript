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
// package org.allbinary.game.layer.geological.resources
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.game.layer.waypoint.WaypointInfoHudPaintable
// import org.allbinary.util.BasicArrayList
// import org.allbinary.graphics.draw.KeyValueDrawCharArray

@global export class GeologicalResourceInfoHudPaintable extends WaypointInfoHudPaintable {

    jclassName(): string {
        return "org.allbinary.game.layer.geological.resources.GeologicalResourceInfoHudPaintable";
    }
    @lazy static readonly RESOURCES: string | null = "Resources: ";
    keyvalueDrawString_GeologicalResourceInfoHudPaintable: KeyValueDrawCharArray | null = null;
    fontHeight: i32 = 0;

    jfields_GeologicalResourceInfoHudPaintable(): void {
    
    this.fontHeight = 0;
    }
    

    jinit_GeologicalResourceInfoHudPaintable_0(): GeologicalResourceInfoHudPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_WaypointInfoHudPaintable_0();
        this.jfields_GeologicalResourceInfoHudPaintable();
        { const jt = new KeyValueDrawCharArray().jinit_KeyValueDrawCharArray_2(GeologicalResourceInfoHudPaintable.RESOURCES, this.textX); if (JThrowable.pending !== null) return this; this.keyvalueDrawString_GeologicalResourceInfoHudPaintable = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.updateMeasurement(graphics); if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = (2 * font!.getHeight()); if (JThrowable.pending !== null) return; this.fontHeight = jt; }; if (JThrowable.pending !== null) return;
    }
    

    updateSelectionInfo(): void {
        if (JThrowable.pending !== null) return;
        super.updateSelectionInfo(); if (JThrowable.pending !== null) return;
        let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(this.rtsLayerP);
        let list: BasicArrayList | null = rtsLayer!.geographicMapCellPositionAreaBase!.getOccupyingGeographicMapCellPositionList(); if (JThrowable.pending !== null) return;
        let total: i32 = 0;
        for (let index: i32 = list!.size(); (--index >= 0) && JThrowable.pending === null; ) {
            let geographicMapCellPosition: GeologicalGeographicMapCellPosition | null = changetype<GeologicalGeographicMapCellPosition | null>(list!.get(index)); if (JThrowable.pending !== null) return;
            { const jt = jnp<GeologicalResource | null>(geographicMapCellPosition!.getGeologicalResource()).getTotal(); if (JThrowable.pending !== null) return; total += jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.keyvalueDrawString_GeologicalResourceInfoHudPaintable!.update(jnp(this.getPrimitiveLongUtil()).getCharArray(total), jnp(this.getPrimitiveLongUtil()).getCurrentTotalDigits()); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paint(graphics); if (JThrowable.pending !== null) return;
        this.keyvalueDrawString_GeologicalResourceInfoHudPaintable!.paint(graphics, (this.y + this.fontHeight)); if (JThrowable.pending !== null) return;
    }
}

