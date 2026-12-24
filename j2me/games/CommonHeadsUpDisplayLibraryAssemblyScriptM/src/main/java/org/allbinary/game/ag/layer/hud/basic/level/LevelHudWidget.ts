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
// package org.allbinary.game.ag.layer.hud.basic.level
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.game.graphics.hud.BasicHud
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.paint.PaintableInterface
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.math.PrimitiveLongUtil

@global export class LevelHudWidget extends BasicHud implements PaintableInterface {

    jclassName(): string {
        return "org.allbinary.game.ag.layer.hud.basic.level.LevelHudWidget";
    }
    level: i32 = 0;
    maxlevel: i32 = 0;
    levelString: StaticArray<u16> | null = null;
    levelNumberCharArray: StaticArray<u16> | null = null;
    levelNumberTotalDigits: i32 = 0;
    offset: i32 = 0;
    primitiveLongUtil: PrimitiveLongUtil | null = null;

    jfields_LevelHudWidget(): void {
    
    
    
    this.levelNumberCharArray = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_CHAR_ARRAY;
    this.levelNumberTotalDigits = 0;
    this.offset = 0;
    
    }
    

    static createHud(maxlevel: i32, location: i32, direction: i32): LevelHudWidget | null {
        if (JThrowable.pending !== null) return null;
        return new LevelHudWidget().jinit_LevelHudWidget_3(maxlevel, location, direction);
    }
    

    jinit_LevelHudWidget_3(maxlevel: i32, location: i32, direction: i32): LevelHudWidget {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicHud_4(location, direction, 2, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).GREY);
        this.jfields_LevelHudWidget(); if (JThrowable.pending !== null) return this;
        { const jt = PrimitiveLongUtil.createPowerOfTen(1000); if (JThrowable.pending !== null) return this; this.primitiveLongUtil = jt; }; if (JThrowable.pending !== null) return this;
        let LEVEL: string | null = "Lv ";
        { const jt = JString.toCharArray0(LEVEL); if (JThrowable.pending !== null) return this; this.levelString = jt; }; if (JThrowable.pending !== null) return this;
        this.maxlevel = maxlevel;
        this.level = maxlevel;
        this.update(); if (JThrowable.pending !== null) return this;
        this.updateMaxHeight = 14;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.getSize() * 4; if (JThrowable.pending !== null) return; this.updateMaxWidth = jt; }; if (JThrowable.pending !== null) return;
        { const jt = font!.charsWidth(this.levelString, 0, this.levelString!.length) + font!.getSize(); if (JThrowable.pending !== null) return; this.offset = jt; }; if (JThrowable.pending !== null) return;
        super.updateMeasurement(graphics); if (JThrowable.pending !== null) return;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        { const jt = this.primitiveLongUtil!.getCharArray(this.level); if (JThrowable.pending !== null) return; this.levelNumberCharArray = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.primitiveLongUtil!.getCurrentTotalDigits(); if (JThrowable.pending !== null) return; this.levelNumberTotalDigits = jt; }; if (JThrowable.pending !== null) return;
    }
    

    setLevel(level: i32): void {
        if (JThrowable.pending !== null) return;
        this.level = level;
        this.update(); if (JThrowable.pending !== null) return;
    }
    

    nextLevel(): void {
        if (JThrowable.pending !== null) return;
        this.level++;
        this.update(); if (JThrowable.pending !== null) return;
    }
    

    previousLevel(): void {
        if (JThrowable.pending !== null) return;
        this.level--;
        if (this.level < 0) {
            this.level = 0;
        }
        this.update(); if (JThrowable.pending !== null) return;
    }
    

    isComplete(): bool {
        if (this.level <= this.maxlevel) {
            return false;
        } else {
            return true;
        }
        return false;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paintDX(graphics, this.levelString, 0, this.levelString!.length, this.levelNumberCharArray, 0, this.levelNumberTotalDigits, this.offset); if (JThrowable.pending !== null) return;
    }
    

    paintThreed(graphics: Graphics | null): void {
    }
}

