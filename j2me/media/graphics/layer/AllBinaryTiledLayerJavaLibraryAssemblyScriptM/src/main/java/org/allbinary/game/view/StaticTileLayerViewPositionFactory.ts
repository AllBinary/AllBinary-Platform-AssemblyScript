/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.view
// import org.allbinary.view.ViewPositionBase
// import org.allbinary.view.ViewPositionFactoryInterface

@global export class StaticTileLayerViewPositionFactory extends JObject implements ViewPositionFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.view.StaticTileLayerViewPositionFactory";
    }

    jinit_StaticTileLayerViewPositionFactory_0(): StaticTileLayerViewPositionFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance(): ViewPositionBase | null {
        if (JThrowable.pending !== null) return null;
        return new StaticTileLayerIntoPositionViewPosition().jinit_StaticTileLayerIntoPositionViewPosition_0();
    }
}

