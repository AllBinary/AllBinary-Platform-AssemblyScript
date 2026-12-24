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
// package org.allbinary.game.displayable.canvas
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.graphics.Anchor
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.color.BasicColorSetUtil
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.graphics.font.FontDebugFactory
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor
// import org.allbinary.graphics.paint.InitUpdatePaintable
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil

@global export class StartIntermissionPaintable extends InitUpdatePaintable implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.StartIntermissionPaintable";
    }
    fontDebugFactory: FontDebugFactory | null = null;
    basicSetColorUtil: BasicColorSetUtil | null = null;
    gameCanvas: AllBinaryGameCanvas | null = null;
    stringArray: StaticArray<string | null> | null = null;
    fontSize: i32 = 0;
    font: Font | null = null;
    lastWidth: StaticArray<i32> | null = null;
    updateMyFontProcessor: MyFontProcessor | null = null;
    myFontProcessor: MyFontProcessor | null = null;
    basicColor: BasicColor | null = null;
    color: i32 = 0;
    lineYOffsetArray: StaticArray<i32> | null = null;
    hasChanged: bool = false;
    anchor: i32 = 0;
    fontHeightP: i32 = 0;
    BEGIN_LEVEL: string | null = null;
    EMPTY_STRING: string | null = null;

    jfields_StartIntermissionPaintable(): void {
    this.fontDebugFactory = FontDebugFactory.getInstance();
    this.basicSetColorUtil = BasicColorSetUtil.getInstance();
    
    
    
    
    
    this.updateMyFontProcessor = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    this.myFontProcessor = this.updateMyFontProcessor;
    this.basicColor = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLACK;
    
    this.lineYOffsetArray = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY;
    this.hasChanged = true;
    this.anchor = Anchor.TOP_LEFT;
    this.fontHeightP = 0;
    this.BEGIN_LEVEL = "Begin Level ";
    this.EMPTY_STRING = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    jinit_StartIntermissionPaintable_4(gameCanvas: AllBinaryGameCanvas | null, stringArray: StaticArray<string | null> | null, basicColor: BasicColor | null, font: Font | null): StartIntermissionPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_InitUpdatePaintable_0();
        this.jfields_StartIntermissionPaintable();
        this.gameCanvas = gameCanvas;
        this.stringArray = stringArray;
        this.lastWidth = new StaticArray<i32>(this.stringArray!.length);
        this.setBasicColorP(basicColor); if (JThrowable.pending !== null) return this;
        { const jt = basicColor!.intValue(); if (JThrowable.pending !== null) return this; this.color = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = font!.getSize(); if (JThrowable.pending !== null) return this; this.fontSize = jt; }; if (JThrowable.pending !== null) return this;
        this.font = font;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        { const jt = font!.getHeight(); if (JThrowable.pending !== null) return; this.fontHeightP = jt; }; if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.myFontProcessor!.process(graphics); if (JThrowable.pending !== null) return;
        let existingFont: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        this.fontDebugFactory!.setFont(this.font, graphics); if (JThrowable.pending !== null) return;
        let displayInfo: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return;
        this.basicSetColorUtil!.setBasicColorP3(graphics, this.basicColor, this.color); if (JThrowable.pending !== null) return;
        let beginWidth: i32 = 0;
        for (let index: i32 = this.lineYOffsetArray!.length - 1; index >= 0; index--) {
            if (this.hasChanged) {
                JArrays.put(this.lastWidth, index, (jnp<Font | null>(graphics!.getFont()).stringWidth(JArrays.get(this.stringArray, index)) >> 1)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            beginWidth = JArrays.get(this.lastWidth, index); if (JThrowable.pending !== null) return;
            graphics!.drawString(JArrays.get(this.stringArray, index), displayInfo!.getLastHalfWidth() - beginWidth, displayInfo!.getLastHalfHeight() - JArrays.get(this.lineYOffsetArray, index), this.anchor); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.hasChanged = false;
        this.fontDebugFactory!.setFont(existingFont, graphics); if (JThrowable.pending !== null) return;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        let level: i32 = jnp<GameInfo | null>(jnp<AllBinaryGameLayerManager | null>(this.gameCanvas!.getLayerManager()).getGameInfo()).getCurrentLevel(); if (JThrowable.pending !== null) return;
        JArrays.put(this.stringArray, 0, JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.BEGIN_LEVEL)).appendint(level))); if (JThrowable.pending !== null) return;
        for (let index: i32 = this.stringArray!.length - 1; index >= 1; index--) {
            JArrays.put(this.stringArray, index, this.EMPTY_STRING); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setBasicColorP(basicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        this.basicColor = basicColor;
    }
    

    getBasicColorP(): BasicColor | null {
        return this.basicColor;
    }
}

