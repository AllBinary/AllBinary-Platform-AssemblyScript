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
    @lazy static jv_instance: CustomMapGeneratorBaseFactory | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): CustomMapGeneratorBaseFactory | null {
        if (!CustomMapGeneratorBaseFactory.js_instance) {
            CustomMapGeneratorBaseFactory.js_instance = true;
            CustomMapGeneratorBaseFactory.jv_instance = new CustomMapGeneratorBaseFactory().jinit_CustomMapGeneratorBaseFactory_0();
        }
        return CustomMapGeneratorBaseFactory.jv_instance;
    }
    static set instance(value: CustomMapGeneratorBaseFactory | null) {
        CustomMapGeneratorBaseFactory.js_instance = true;
        CustomMapGeneratorBaseFactory.jv_instance = value;
    }
    

    static getInstance(): CustomMapGeneratorBaseFactory | null {
        return CustomMapGeneratorBaseFactory.instance;
    }
    

    jinit_CustomMapGeneratorBaseFactory_0(): CustomMapGeneratorBaseFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    create(raceTrackGeographicMap: RaceTrackGeographicMap | null): CustomMapGeneratorBase | null {
        return new CustomMapGeneratorBase().jinit_CustomMapGeneratorBase_0();
    }
}

