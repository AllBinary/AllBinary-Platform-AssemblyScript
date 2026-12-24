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
// package org.allbinary.media.graphics.geography.map

@global export class GeographicMapCellPositionBaseFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapCellPositionBaseFactory";
    }

    jinit_GeographicMapCellPositionBaseFactory_0(): GeographicMapCellPositionBaseFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance1(geographicMapInterface: BasicGeographicMap | null): BasicGeographicMapCellPositionFactory | null {
        if (JThrowable.pending !== null) return null;
        return new BasicGeographicMapCellPositionFactory().jinit_BasicGeographicMapCellPositionFactory_1(geographicMapInterface);
    }
}

