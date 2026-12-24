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

@global export class CustomMapGeneratorFactory extends CustomMapGeneratorBaseFactory {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.CustomMapGeneratorFactory";
    }

    jinit_CustomMapGeneratorFactory_0(): CustomMapGeneratorFactory {
        super.jinit_CustomMapGeneratorBaseFactory_0();
        return this;
    }
    

    create(raceTrackGeographicMap: RaceTrackGeographicMap | null): CustomMapGeneratorBase | null {
        if (JThrowable.pending !== null) return null;
        return new CustomMapGenerator().jinit_CustomMapGenerator_1(raceTrackGeographicMap);
    }
}

