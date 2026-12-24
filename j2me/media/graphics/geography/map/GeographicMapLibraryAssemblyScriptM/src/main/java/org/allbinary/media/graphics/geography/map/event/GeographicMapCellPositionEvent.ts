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
// import org.allbinary.graphics.CellPosition
// import org.allbinary.graphics.CellPositionFactory
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition

@global export class GeographicMapCellPositionEvent extends AllBinaryEventObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.event.GeographicMapCellPositionEvent";
    }
    geographicMapCellPosition: CellPosition | null = null;

    jfields_GeographicMapCellPositionEvent(): void {
    this.geographicMapCellPosition = jnp<CellPositionFactory | null>(CellPositionFactory.getInstance()).NONE;
    }
    

    jinit_GeographicMapCellPositionEvent_2(anyType: Object | null, geographicMapCellPosition: CellPosition | null): GeographicMapCellPositionEvent {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryEventObject_1(anyType);
        this.jfields_GeographicMapCellPositionEvent();
        this.geographicMapCellPosition = geographicMapCellPosition;
        return this;
    }
    

    init(anyType: Object | null): void {
        if (JThrowable.pending !== null) return;
        this.setSource(anyType); if (JThrowable.pending !== null) return;
    }
    

    setGeographicMapCellPosition(geographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        this.geographicMapCellPosition = geographicMapCellPosition;
    }
    

    getGeographicMapCellPosition(): GeographicMapCellPosition | null {
        return changetype<GeographicMapCellPosition | null>(this.geographicMapCellPosition);
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("CellPositionEvent: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("\nGeographicMapCellPosition: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(this.getGeographicMapCellPosition())); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

