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
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.animation.Animation
// import org.allbinary.animation.NullAnimationFactory
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor
// import org.allbinary.graphics.paint.InitUpdatePaintable
// import org.allbinary.input.motion.button.CommonButtons
// import org.allbinary.input.motion.button.TouchButtonLocationHelper
// import org.allbinary.logic.math.PrimitiveLongUtil

@global export class SelectionHudPaintable extends InitUpdatePaintable implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.SelectionHudPaintable";
    }
    y: i32 = 0;
    primitiveLongUtil: PrimitiveLongUtil | null = null;
    updateMyFontProcessor: MyFontProcessor | null = null;
    myFontProcessor: MyFontProcessor | null = null;
    x: i32 = 0;
    textX: i32 = 0;
    imageX: i32 = 0;
    basicColor: BasicColor | null = null;
    color: i32 = 0;
    width: i32 = 0;
    height: i32 = 0;
    name: string | null = null;
    animationInterface: Animation | null = null;
    backgroundColor: i32 = 0;

    jfields_SelectionHudPaintable(): void {
    this.y = jnp<CommonButtons | null>(CommonButtons.getInstance()).STANDARD_BUTTON_SIZE + 17;
    
    this.updateMyFontProcessor = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    this.myFontProcessor = this.updateMyFontProcessor;
    this.x = 0;
    this.textX = 0;
    this.imageX = 0;
    this.basicColor = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLACK;
    this.color = 0;
    this.width = 0;
    this.height = 0;
    this.name = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.animationInterface = jnp<NullAnimationFactory | null>(NullAnimationFactory.getFactoryInstance()).getInstance1(0);
    this.backgroundColor = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).GREY!.intValue();
    }
    

    jinit_SelectionHudPaintable_0(): SelectionHudPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_InitUpdatePaintable_0();
        this.jfields_SelectionHudPaintable();
        this.update(); if (JThrowable.pending !== null) return this;
        { const jt = PrimitiveLongUtil.createPowerOfTen(10000); if (JThrowable.pending !== null) return this; this.primitiveLongUtil = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let commonButtons: CommonButtons | null = CommonButtons.getInstance(); if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        this.setHeight(commonButtons!.STANDARD_BUTTON_SIZE + font!.getHeight()); if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        let commonButtons: CommonButtons | null = CommonButtons.getInstance(); if (JThrowable.pending !== null) return;
        let touchButtonLocationHelper: TouchButtonLocationHelper | null = new TouchButtonLocationHelper().jinit_TouchButtonLocationHelper_0(); if (JThrowable.pending !== null) return;
        let displayInfoSingleton: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return;
        { const jt = commonButtons!.STANDARD_BUTTON_SIZE + touchButtonLocationHelper!.getColumnsRemainderHalf(); if (JThrowable.pending !== null) return; this.x = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.getX() + 4; if (JThrowable.pending !== null) return; this.textX = jt; }; if (JThrowable.pending !== null) return;
        { const jt = displayInfoSingleton!.getLastWidth() - this.getX() * 2; if (JThrowable.pending !== null) return; this.width = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.getWidth() + touchButtonLocationHelper!.getColumnsRemainderHalf() - 10; if (JThrowable.pending !== null) return; this.imageX = jt; }; if (JThrowable.pending !== null) return;
        this.myFontProcessor = this.updateMyFontProcessor;
    }
    

    updateSelectionInfo(): void {
    }
    

    updateInfo(): void {
    }
    

    getPrimitiveLongUtil(): PrimitiveLongUtil | null {
        return this.primitiveLongUtil;
    }
    

    setAnimationInterface(animationInterface: Animation | null): void {
        if (JThrowable.pending !== null) return;
        this.animationInterface = animationInterface;
    }
    

    getAnimationInterface(): Animation | null {
        return this.animationInterface;
    }
    

    setName(name: string | null): void {
        if (JThrowable.pending !== null) return;
        this.name = name;
    }
    

    getName(): string | null {
        return this.name;
    }
    

    setBasicColorP(basicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        this.basicColor = basicColor;
        this.setColor(basicColor!.intValue()); if (JThrowable.pending !== null) return;
    }
    

    getBasicColorP(): BasicColor | null {
        return this.basicColor;
    }
    

    setColor(color: i32): void {
        if (JThrowable.pending !== null) return;
        this.color = color;
    }
    

    getColor(): i32 {
        return this.color;
    }
    

    getWidth(): i32 {
        return this.width;
    }
    

    setHeight(height: i32): void {
        if (JThrowable.pending !== null) return;
        this.height = height;
    }
    

    getHeight(): i32 {
        return this.height;
    }
    

    getX(): i32 {
        return this.x;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.myFontProcessor!.process(graphics); if (JThrowable.pending !== null) return;
        graphics!.setColor(this.backgroundColor); if (JThrowable.pending !== null) return;
        graphics!.drawRect(this.getX(), this.y, this.getWidth(), this.getHeight()); if (JThrowable.pending !== null) return;
        graphics!.setColor(this.getColor()); if (JThrowable.pending !== null) return;
        graphics!.drawString(this.getName(), this.textX, this.y, 0); if (JThrowable.pending !== null) return;
    }
}

