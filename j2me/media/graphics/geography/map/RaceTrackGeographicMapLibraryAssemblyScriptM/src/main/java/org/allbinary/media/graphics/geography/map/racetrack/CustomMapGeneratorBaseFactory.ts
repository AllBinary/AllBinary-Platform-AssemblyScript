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
// package org.allbinary.media.graphics.geography.map.racetrack

@global export class CustomMapGeneratorBaseFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.CustomMapGeneratorBaseFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CustomMapGeneratorBaseFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); CustomMapGeneratorBaseFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CustomMapGeneratorBaseFactory.jclinitDone = true;
        CustomMapGeneratorBaseFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: CustomMapGeneratorBaseFactory | null = null;
    static get instance(): CustomMapGeneratorBaseFactory | null {
        CustomMapGeneratorBaseFactory.jclinit();
        return CustomMapGeneratorBaseFactory.jv_instance;
    }
    static set instance(value: CustomMapGeneratorBaseFactory | null) {
        CustomMapGeneratorBaseFactory.jclinit();
        CustomMapGeneratorBaseFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        CustomMapGeneratorBaseFactory.jv_instance = new CustomMapGeneratorBaseFactory().jinit_CustomMapGeneratorBaseFactory_0();
    }
    

    static getInstance(): CustomMapGeneratorBaseFactory | null {
        return CustomMapGeneratorBaseFactory.instance;
    }
    

    jinit_CustomMapGeneratorBaseFactory_0(): CustomMapGeneratorBaseFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    create(raceTrackGeographicMap: RaceTrackGeographicMap | null): CustomMapGeneratorBase | null {
        if (JThrowable.pending !== null) return null;
        return new CustomMapGeneratorBase().jinit_CustomMapGeneratorBase_0();
    }
}

