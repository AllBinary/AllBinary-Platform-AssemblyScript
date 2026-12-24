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
// package org.allbinary.game.layer.hud.basic
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.graphics.opengles.OpenGLFeatureUtil
// import org.allbinary.game.graphics.hud.BasicHud
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.logic.math.MathUtil
// import org.allbinary.logic.math.PrimitiveLongSingleton
// import org.allbinary.logic.math.PrimitiveLongUtil

@global export class VelocityWidget extends BasicHud {

    jclassName(): string {
        return "org.allbinary.game.layer.hud.basic.VelocityWidget";
    }
    KILOMETERS_PER_HOUR_STR: StaticArray<u16> | null = null;
    totalChars: i32 = 0;
    velocity: i32 = 0;
    maxVelocity: i32 = 0;
    string: StaticArray<u16> | null = null;
    totalDigits: i32 = 0;
    powerOfTenVelocity: i32 = 0;
    primitiveLongUtil: PrimitiveLongUtil | null = null;
    offset: i32 = 0;
    offset2: i32 = 0;

    jfields_VelocityWidget(): void {
    this.KILOMETERS_PER_HOUR_STR = StaticArray.fromArray<u16>([(<u16>0x20), (<u16>0x6B), (<u16>0x6D), (<u16>0x2F), (<u16>0x68)]);
    this.totalChars = this.KILOMETERS_PER_HOUR_STR!.length;
    
    
    this.string = jnp<PrimitiveLongSingleton | null>(PrimitiveLongSingleton.getInstance()).ZERO;
    this.totalDigits = 1;
    
    
    this.offset = 0;
    this.offset2 = 0;
    }
    

    jinit_VelocityWidget_4(powerOfTenVelocity: i32, location: i32, direction: i32, basicColor: BasicColor | null): VelocityWidget {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicHud_4(location, direction, 2, basicColor);
        this.jfields_VelocityWidget();
        this.powerOfTenVelocity = powerOfTenVelocity;
        this.maxVelocity = powerOfTenVelocity;
        this.velocity = 0;
        { const jt = PrimitiveLongUtil.createPowerOfTen(powerOfTenVelocity); if (JThrowable.pending !== null) return this; this.primitiveLongUtil = jt; }; if (JThrowable.pending !== null) return this;
        this.updateMaxHeight = 14;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.getSize() * (5 + jnp<MathUtil | null>(MathUtil.getInstance()).getTotalDigits(this.powerOfTenVelocity) + 1); if (JThrowable.pending !== null) return; this.updateMaxWidth = jt; }; if (JThrowable.pending !== null) return;
        super.updateMeasurement(graphics); if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.defaultStringWidth(font, this.primitiveLongUtil!.getMaxDigits()) + MyFontProcessor.defaultStringWidth(font, 2); if (JThrowable.pending !== null) return; this.offset = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.offset - MyFontProcessor.defaultStringWidth(font, this.totalDigits) - MyFontProcessor.defaultStringWidth(font, 2); if (JThrowable.pending !== null) return; this.offset2 = jt; }; if (JThrowable.pending !== null) return;
    }
    

    get(): i32 {
        return this.velocity;
    }
    

    add(value: i32): void {
        if (JThrowable.pending !== null) return;
        this.set(this.velocity + value); if (JThrowable.pending !== null) return;
    }
    

    set(value: i32): void {
        if (JThrowable.pending !== null) return;
        let lastVelocity: i32 = this.velocity;
        this.velocity = value;
        if (this.velocity > this.maxVelocity) {
            this.velocity = 0;
        }
        if (lastVelocity != this.velocity) {
            { const jt = this.primitiveLongUtil!.getCharArray(this.velocity * 18); if (JThrowable.pending !== null) return; this.string = jt; }; if (JThrowable.pending !== null) return;
            if (jnp<OpenGLFeatureUtil | null>(OpenGLFeatureUtil.getInstance()).isAnyThreed()) { if (JThrowable.pending !== null) return;
                { const jt = this.primitiveLongUtil!.getCurrentTotalDigits() + 1; if (JThrowable.pending !== null) return; this.totalDigits = jt; }; if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                { const jt = this.primitiveLongUtil!.getCurrentTotalDigits(); if (JThrowable.pending !== null) return; this.totalDigits = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.myFontProcessor = this.updateMyFontProcessor;
        } if (JThrowable.pending !== null) return;
    }
    

    reduce(value: i32): void {
        if (JThrowable.pending !== null) return;
        this.set(this.velocity - value); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paintDXY(graphics, this.string, 0, this.totalDigits, this.KILOMETERS_PER_HOUR_STR, 0, this.totalChars, this.offset2, this.offset); if (JThrowable.pending !== null) return;
    }
}

