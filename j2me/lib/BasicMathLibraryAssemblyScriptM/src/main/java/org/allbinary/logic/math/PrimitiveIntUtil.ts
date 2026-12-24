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
// package org.allbinary.logic.math
// import org.allbinary.logic.NullUtil

@global export class PrimitiveIntUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.math.PrimitiveIntUtil";
    }
    

    jinit_PrimitiveIntUtil_0(): PrimitiveIntUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static getArrayInstance(): StaticArray<i32> | null {
        if (JThrowable.pending !== null) return null;
        return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY;
    }
    

    static getTwoDimensionalArrayInstance(): StaticArray<StaticArray<i32> | null> | null {
        if (JThrowable.pending !== null) return null;
        return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY_ARRAY;
    }
}

