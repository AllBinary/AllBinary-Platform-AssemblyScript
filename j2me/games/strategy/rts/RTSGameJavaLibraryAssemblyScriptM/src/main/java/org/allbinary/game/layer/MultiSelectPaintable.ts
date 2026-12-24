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
// package org.allbinary.game.layer
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.logic.NullUtil

@global export class MultiSelectPaintable extends SelectionHudPaintable {

    jclassName(): string {
        return "org.allbinary.game.layer.MultiSelectPaintable";
    }
    rootNameList: BasicArrayList | null = null;
    totalCharArray: StaticArray<u16> | null = null;
    rootNamesString: string | null = null;
    TOTAL: string | null = null;
    backgroundColor_MultiSelectPaintable: i32 = 0;
    totalWidth: i32 = 0;
    textLine2Y: i32 = 0;

    jfields_MultiSelectPaintable(): void {
    this.rootNameList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.totalCharArray = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_CHAR_ARRAY;
    this.rootNamesString = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.TOTAL = "Total Selected: ";
    this.backgroundColor_MultiSelectPaintable = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).GREY!.intValue();
    this.totalWidth = 0;
    this.textLine2Y = 0;
    }
    

    jinit_MultiSelectPaintable_0(): MultiSelectPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_SelectionHudPaintable_0();
        this.jfields_MultiSelectPaintable();
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.updateMeasurement(graphics); if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.stringWidth(this.TOTAL); if (JThrowable.pending !== null) return; this.totalWidth = jt; }; if (JThrowable.pending !== null) return;
        { const jt = (this.y + font!.getHeight()); if (JThrowable.pending !== null) return; this.textLine2Y = jt; }; if (JThrowable.pending !== null) return;
    }
    

    update_1(list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        this.clear(); if (JThrowable.pending !== null) return;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return;
        { const jt = jnp(this.getPrimitiveLongUtil()).getCharArray(size); if (JThrowable.pending !== null) return; this.totalCharArray = jt; }; if (JThrowable.pending !== null) return;
        for (let index: i32 = list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let rtsLayer: RTSLayer | null = changetype<RTSLayer | null>(list!.get(index)); if (JThrowable.pending !== null) return;
            if (!this.rootNameList!.contains(rtsLayer!.getRootName())) { if (JThrowable.pending !== null) return;
                this.rootNameList!.add(rtsLayer!.getRootName()); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let COMMA_SEP: string | null = jnp<CommonSeps | null>(CommonSeps.getInstance()).COMMA_SEP; if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        for (let index: i32 = this.rootNameList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let rootName: string | null = changetype<string | null>(this.rootNameList!.get(index)); if (JThrowable.pending !== null) return;
            stringBuffer!.append(rootName); if (JThrowable.pending !== null) return;
            if (index != 0) {
                stringBuffer!.append(COMMA_SEP); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) return; this.rootNamesString = jt; }; if (JThrowable.pending !== null) return;
    }
    

    clear(): void {
        if (JThrowable.pending !== null) return;
        this.rootNameList!.clear(); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        graphics!.setColor(this.backgroundColor_MultiSelectPaintable); if (JThrowable.pending !== null) return;
        graphics!.drawRect(this.getX(), this.y, this.getWidth(), this.getHeight()); if (JThrowable.pending !== null) return;
        graphics!.setColor(this.getColor()); if (JThrowable.pending !== null) return;
        graphics!.drawString(this.TOTAL, this.textX, this.y, 0); if (JThrowable.pending !== null) return;
        graphics!.drawChars(this.totalCharArray, 0, jnp(this.getPrimitiveLongUtil()).getCurrentTotalDigits(), this.textX + this.totalWidth, this.y, 0); if (JThrowable.pending !== null) return;
        graphics!.drawString(this.rootNamesString, this.textX, this.textLine2Y, 0); if (JThrowable.pending !== null) return;
    }
}

