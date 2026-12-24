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
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.math.PositionStrings
// import org.allbinary.util.ABHashtable

@global export class LayerUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.LayerUtil";
    }
    @lazy static readonly HASHTABLE: string | null = "Hashtable: ";

    jinit_LayerUtil_0(): LayerUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static toString4(hashtable: ABHashtable | null, x: i32, y: i32, z: i32): string | null {
        if (JThrowable.pending !== null) return null;
        let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return null;
        let positionStrings: PositionStrings | null = PositionStrings.getInstance(); if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(LayerUtil.HASHTABLE); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(hashtable)); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(commonSeps!.SPACE); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(positionStrings!.X_LABEL); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(x); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(commonSeps!.SPACE); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(positionStrings!.Y_LABEL); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(y); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(commonSeps!.SPACE); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(positionStrings!.Z_LABEL); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(z); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

