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
// package org.allbinary.game.configuration.feature

@global export class TouchFeatureFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.configuration.feature.TouchFeatureFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchFeatureFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchFeatureFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchFeatureFactory.jclinitDone = true;
        TouchFeatureFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchFeatureFactory | null = null;
    static get instance(): TouchFeatureFactory | null {
        TouchFeatureFactory.jclinit();
        return TouchFeatureFactory.jv_instance;
    }
    static set instance(value: TouchFeatureFactory | null) {
        TouchFeatureFactory.jclinit();
        TouchFeatureFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchFeatureFactory.jv_instance = new TouchFeatureFactory().jinit_TouchFeatureFactory_0();
    }
    TOUCH_ENABLED: TouchFeature | null = null;
    SHOW_SCREEN_BUTTONS: TouchFeature | null = null;
    AUTO_HIDE_SHOW_SCREEN_BUTTONS: TouchFeature | null = null;
    HIDE_SCREEN_BUTTONS: TouchFeature | null = null;

    jfields_TouchFeatureFactory(): void {
    this.TOUCH_ENABLED = new TouchFeature().jinit_TouchFeature_1("Touch Enabled");
    this.SHOW_SCREEN_BUTTONS = new TouchFeature().jinit_TouchFeature_1("Show");
    this.AUTO_HIDE_SHOW_SCREEN_BUTTONS = new TouchFeature().jinit_TouchFeature_1("Auto Hide (One Level)");
    this.HIDE_SCREEN_BUTTONS = new TouchFeature().jinit_TouchFeature_1("Hide");
    }
    

    static getInstance(): TouchFeatureFactory | null {
        return TouchFeatureFactory.instance;
    }
    

    jinit_TouchFeatureFactory_0(): TouchFeatureFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TouchFeatureFactory();
        return this;
    }
}

