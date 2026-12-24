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
// package org.allbinary.media.graphics.geography.map.event
// import org.allbinary.graphics.CellPositionFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionTracking

@global export class GeographicMapCellPositionEventUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.event.GeographicMapCellPositionEventUtil";
    }
    geographicMapCellPositionEvent: GeographicMapCellPositionEvent | null = null;
    geographicMapCellPositionEventHandler: GeographicMapCellPositionEventHandler | null = null;

    jfields_GeographicMapCellPositionEventUtil(): void {
    
    this.geographicMapCellPositionEventHandler = GeographicMapCellPositionEventHandler.getInstance();
    }
    

    jinit_GeographicMapCellPositionEventUtil_1(anyType: Object | null): GeographicMapCellPositionEventUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GeographicMapCellPositionEventUtil();
        { const jt = new GeographicMapCellPositionEvent().jinit_GeographicMapCellPositionEvent_2(anyType, jnp<CellPositionFactory | null>(CellPositionFactory.getInstance()).NONE); if (JThrowable.pending !== null) return this; this.geographicMapCellPositionEvent = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    update(geographicMapCellPositionTracking: GeographicMapCellPositionTracking | null): void {
        if (JThrowable.pending !== null) return;
        this.geographicMapCellPositionEvent!.setGeographicMapCellPosition(geographicMapCellPositionTracking!.getCurrentGeographicMapCellPosition()); if (JThrowable.pending !== null) return;
        this.geographicMapCellPositionEventHandler!.fireEvent(this.geographicMapCellPositionEvent); if (JThrowable.pending !== null) return;
    }
    

    remove(geographicMapCellPositionTracking: GeographicMapCellPositionTracking | null): void {
        if (JThrowable.pending !== null) return;
        this.geographicMapCellPositionEvent!.setGeographicMapCellPosition(geographicMapCellPositionTracking!.getCurrentGeographicMapCellPosition()); if (JThrowable.pending !== null) return;
        this.geographicMapCellPositionEventHandler!.fireRemoveEvent(this.geographicMapCellPositionEvent); if (JThrowable.pending !== null) return;
    }
}

