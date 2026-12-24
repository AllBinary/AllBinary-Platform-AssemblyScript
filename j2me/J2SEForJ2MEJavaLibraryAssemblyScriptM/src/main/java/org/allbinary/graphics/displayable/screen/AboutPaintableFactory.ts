/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2022 AllBinary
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
// package org.allbinary.graphics.displayable.screen
// import org.allbinary.game.paint.AboutPaintable
// import org.allbinary.graphics.paint.NullPaintable
// import org.allbinary.graphics.paint.Paintable
// import org.allbinary.logic.string.StringUtil

@global export class AboutPaintableFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.displayable.screen.AboutPaintableFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AboutPaintableFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); AboutPaintableFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AboutPaintableFactory.jclinitDone = true;
        AboutPaintableFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AboutPaintableFactory | null = null;
    static get instance(): AboutPaintableFactory | null {
        AboutPaintableFactory.jclinit();
        return AboutPaintableFactory.jv_instance;
    }
    static set instance(value: AboutPaintableFactory | null) {
        AboutPaintableFactory.jclinit();
        AboutPaintableFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        AboutPaintableFactory.jv_instance = new AboutPaintableFactory().jinit_AboutPaintableFactory_0();
    }
    paintableArray: StaticArray<Paintable | null> | null = null;

    jfields_AboutPaintableFactory(): void {
    this.paintableArray = StaticArray.fromArray<Paintable | null>([NullPaintable.getInstance()]);
    }
    

    static getInstance(): AboutPaintableFactory | null {
        return AboutPaintableFactory.instance;
    }
    

    jinit_AboutPaintableFactory_0(): AboutPaintableFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AboutPaintableFactory();
        let INFO: StaticArray<string | null> | null = StaticArray.fromArray<string | null>(["Built with the", "AllBinary Platform", jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, "Comments or Questions:", "support@allbinary.com"]); if (JThrowable.pending !== null) return this;
        let DEVELOPERS: StaticArray<string | null> | null = StaticArray.fromArray<string | null>(["Developed By:", "Travis Berthelot"]);
        { const jt = jnp<AboutPaintable | null>(AboutPaintable.getInstance2(INFO, DEVELOPERS)).getPaintableArrayInstance(); if (JThrowable.pending !== null) return this; this.paintableArray = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
}

