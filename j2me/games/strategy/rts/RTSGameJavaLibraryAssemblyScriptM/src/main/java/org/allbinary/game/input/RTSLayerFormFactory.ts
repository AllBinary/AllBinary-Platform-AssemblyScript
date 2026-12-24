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
// package org.allbinary.game.input
// import org.allbinary.game.layer.RTSLayer
// import org.allbinary.graphics.form.ScrollSelectionForm

@global export class RTSLayerFormFactory extends JObject implements RTSLayerFormFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.input.RTSLayerFormFactory";
    }

    jinit_RTSLayerFormFactory_0(): RTSLayerFormFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance1(rtsLayer: RTSLayer | null): ScrollSelectionForm | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
}

