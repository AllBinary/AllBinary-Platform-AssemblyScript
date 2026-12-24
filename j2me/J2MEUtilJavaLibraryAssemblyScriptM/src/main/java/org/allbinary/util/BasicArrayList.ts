// Generated Code Do Not Modify
// package org.allbinary.util
// import jsinterop.annotations.JsType
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.string.CommonLabels
// import org.allbinary.string.CommonSeps
// import jsinterop.annotations.JsMethod
// import jsinterop.annotations.JsConstructor
// import jsinterop.annotations.JsProperty

//This is a very fast and simple resizable list.
@global export class BasicArrayList extends JObject {

    jclassName(): string {
        return "org.allbinary.util.BasicArrayList";
    }
    @lazy static readonly SIZE: string | null = ", Size: ";
    arrayUtil: ArrayUtil | null = null;
    objectArray: StaticArray<Object | null> | null = null;
    currentIndex: i32 = 0;

    jfields_BasicArrayList(): void {
    this.arrayUtil = ArrayUtil.getInstance();
    
    this.currentIndex = 0;
    }
    

    jinit_BasicArrayList_1(objectArray: StaticArray<Object | null> | null): BasicArrayList {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BasicArrayList();
        this.objectArray = objectArray;
        return this;
    }
    

    addAt(index: i32, element: Object | null): void {
        if (JThrowable.pending !== null) return;
        if (index > this.currentIndex || index < 0) {
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
            stringBuffer!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).INDEX_LABEL); if (JThrowable.pending !== null) return;
            stringBuffer!.appendint(index); if (JThrowable.pending !== null) return;
            stringBuffer!.append(BasicArrayList.SIZE); if (JThrowable.pending !== null) return;
            stringBuffer!.appendint(this.currentIndex); if (JThrowable.pending !== null) return;
            { JThrowable.raise(new JIndexOutOfBoundsException().jinit_JIndexOutOfBoundsException_1(JObject.jtoString(stringBuffer))); return; }
        } if (JThrowable.pending !== null) return;
        this.ensureCapacity(this.currentIndex + 1); if (JThrowable.pending !== null) return;
        JSystem.arraycopy(this.objectArray, index, this.objectArray, index + 1, this.currentIndex - index); if (JThrowable.pending !== null) return;
        JArrays.put(this.objectArray, index, element); if (JThrowable.pending !== null) return;
        this.currentIndex++;
    }
    

    add(anyType: Object | null): bool {
        if (JThrowable.pending !== null) return false;
        this.ensureCapacity(this.currentIndex + 1); if (JThrowable.pending !== null) return false;
        JArrays.put(this.objectArray, this.currentIndex++, anyType); if (JThrowable.pending !== null) return false;
        return true;
    }
    

    removeAt(index: i32): Object | null {
        if (JThrowable.pending !== null) return null;
        if (index >= this.currentIndex) {
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).INDEX_LABEL); if (JThrowable.pending !== null) return null;
            stringBuffer!.appendint(index); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(BasicArrayList.SIZE); if (JThrowable.pending !== null) return null;
            stringBuffer!.appendint(this.currentIndex); if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new JIndexOutOfBoundsException().jinit_JIndexOutOfBoundsException_1(JObject.jtoString(stringBuffer))); return null; }
        } if (JThrowable.pending !== null) return null;
        let oldValue: Object | null = JArrays.get(this.objectArray, index); if (JThrowable.pending !== null) return null;
        let numMoved: i32 = this.currentIndex - index - 1;
        if (numMoved > 0) {
            JSystem.arraycopy(this.objectArray, index + 1, this.objectArray, index, numMoved); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        JArrays.put(this.objectArray, --this.currentIndex, null); if (JThrowable.pending !== null) return null;
        return oldValue;
    }
    

    remove(anyType: Object | null): bool {
        if (JThrowable.pending !== null) return false;
        if (anyType == null) {
            for (let index: i32 = 0; index < this.currentIndex; index++) {
                if (JArrays.get(this.objectArray, index) == null) { if (JThrowable.pending !== null) return false;
                    let numMoved: i32 = this.currentIndex - index - 1;
                    if (numMoved > 0) {
                        JSystem.arraycopy(this.objectArray, index + 1, this.objectArray, index, numMoved); if (JThrowable.pending !== null) return false;
                    } if (JThrowable.pending !== null) return false;
                    JArrays.put(this.objectArray, --this.currentIndex, null); if (JThrowable.pending !== null) return false;
                    return true;
                } if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
        } else {
            for (let index: i32 = 0; index < this.currentIndex; index++) {
                if (anyType == JArrays.get(this.objectArray, index) || JObject.jequals(anyType, JArrays.get(this.objectArray, index))) { if (JThrowable.pending !== null) return false;
                    let numMoved: i32 = this.currentIndex - index - 1;
                    if (numMoved > 0) {
                        JSystem.arraycopy(this.objectArray, index + 1, this.objectArray, index, numMoved); if (JThrowable.pending !== null) return false;
                    } if (JThrowable.pending !== null) return false;
                    JArrays.put(this.objectArray, --this.currentIndex, null); if (JThrowable.pending !== null) return false;
                    return true;
                } if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    removeAll2(list: BasicArrayList | null): bool {
        if (JThrowable.pending !== null) return false;
        let result: bool = true;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return false;
        for (let index: i32 = 0; index < size; index++) {
            if (this.remove(list!.get(index))) { if (JThrowable.pending !== null) return false;
            } else { if (JThrowable.pending !== null) return false;
                result = false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return result;
    }
    

    addAll2(list: BasicArrayList | null): bool {
        if (JThrowable.pending !== null) return false;
        this.ensureCapacity(this.currentIndex + list!.currentIndex); if (JThrowable.pending !== null) return false;
        let listSize: i32 = list!.currentIndex;
        for (let index: i32 = 0; index < listSize; index++) {
            JArrays.put(this.objectArray, this.currentIndex++, JArrays.get(list!.objectArray, index)); if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return true;
    }
    

    addAllList(list: BasicArrayList | null): bool {
        if (JThrowable.pending !== null) return false;
        let newObjectArray: StaticArray<Object | null> | null = list!.toArray(); if (JThrowable.pending !== null) return false;
        return this.addAll(newObjectArray);
    }
    

    addAll(newObjectArray: StaticArray<Object | null> | null): bool {
        if (JThrowable.pending !== null) return false;
        let numSize: i32 = newObjectArray!.length;
        this.ensureCapacity(this.currentIndex + numSize); if (JThrowable.pending !== null) return false;
        JSystem.arraycopy(newObjectArray, 0, this.objectArray, this.currentIndex, numSize); if (JThrowable.pending !== null) return false;
        this.currentIndex += numSize;
        return numSize != 0;
    }
    

    ensureCapacity(minSize: i32): void {
        if (JThrowable.pending !== null) return;
        let oldCapacity: i32 = this.objectArray!.length;
        if (minSize > oldCapacity) {
            let newCapacity: i32 = ((oldCapacity * 3) >> 1) + 1;
            if (newCapacity < minSize) {
                newCapacity = minSize;
            }
            { const jt = this.arrayUtil!.copyOf(this.objectArray, newCapacity); if (JThrowable.pending !== null) return; this.objectArray = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    trimToSize(): void {
        if (JThrowable.pending !== null) return;
        let oldCapacity: i32 = this.objectArray!.length;
        if (this.currentIndex < oldCapacity) {
            { const jt = this.arrayUtil!.copyOf(this.objectArray, this.currentIndex); if (JThrowable.pending !== null) return; this.objectArray = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    indexOf(anyType: Object | null): i32 {
        if (JThrowable.pending !== null) return 0;
        if (anyType == null) {
            for (let i: i32 = 0; i < this.currentIndex; i++) {
                if (JArrays.get(this.objectArray, i) == null) { if (JThrowable.pending !== null) return 0;
                    return i;
                } if (JThrowable.pending !== null) return 0;
            } if (JThrowable.pending !== null) return 0;
        } else {
            for (let i: i32 = 0; i < this.currentIndex; i++) {
                if (JObject.jequals(anyType, JArrays.get(this.objectArray, i))) { if (JThrowable.pending !== null) return 0;
                    return i;
                } if (JThrowable.pending !== null) return 0;
            } if (JThrowable.pending !== null) return 0;
        } if (JThrowable.pending !== null) return 0;
        return -1;
    }
    

    lastIndexOf(anyType: Object | null): i32 {
        if (JThrowable.pending !== null) return 0;
        if (anyType == null) {
            for (let i: i32 = this.currentIndex - 1; i >= 0; i--) {
                if (JArrays.get(this.objectArray, i) == null) { if (JThrowable.pending !== null) return 0;
                    return i;
                } if (JThrowable.pending !== null) return 0;
            } if (JThrowable.pending !== null) return 0;
        } else {
            for (let i: i32 = this.currentIndex - 1; i >= 0; i--) {
                if (JObject.jequals(anyType, JArrays.get(this.objectArray, i))) { if (JThrowable.pending !== null) return 0;
                    return i;
                } if (JThrowable.pending !== null) return 0;
            } if (JThrowable.pending !== null) return 0;
        } if (JThrowable.pending !== null) return 0;
        return -1;
    }
    

    get(index: i32): Object | null {
        if (JThrowable.pending !== null) return null;
        if (index >= this.currentIndex) {
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).INDEX_LABEL); if (JThrowable.pending !== null) return null;
            stringBuffer!.appendint(index); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(BasicArrayList.SIZE); if (JThrowable.pending !== null) return null;
            stringBuffer!.appendint(this.currentIndex); if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new JIndexOutOfBoundsException().jinit_JIndexOutOfBoundsException_1(JObject.jtoString(stringBuffer))); return null; }
        } if (JThrowable.pending !== null) return null;
        return JArrays.get(this.objectArray, index);
    }
    

    set(index: i32, element: Object | null): Object | null {
        if (JThrowable.pending !== null) return null;
        if (index >= this.currentIndex) {
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).INDEX_LABEL); if (JThrowable.pending !== null) return null;
            stringBuffer!.appendint(index); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(BasicArrayList.SIZE); if (JThrowable.pending !== null) return null;
            stringBuffer!.appendint(this.currentIndex); if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new JIndexOutOfBoundsException().jinit_JIndexOutOfBoundsException_1(JObject.jtoString(stringBuffer))); return null; }
        } if (JThrowable.pending !== null) return null;
        let oldValue: Object | null = JArrays.get(this.objectArray, index); if (JThrowable.pending !== null) return null;
        JArrays.put(this.objectArray, index, element); if (JThrowable.pending !== null) return null;
        return oldValue;
    }
    

    clear(): void {
        if (JThrowable.pending !== null) return;
        for (let i: i32 = 0; i < this.currentIndex; i++) {
            JArrays.put(this.objectArray, i, null); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.currentIndex = 0;
    }
    

    size(): i32 {
        return this.currentIndex;
    }
    

    isEmpty(): bool {
        return this.currentIndex == 0;
    }
    

    contains(anyType: Object | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.indexOf(anyType) >= 0;
    }
    

    toArray(): StaticArray<Object | null> | null {
        if (JThrowable.pending !== null) return null;
        return this.arrayUtil!.copyOf(this.objectArray, this.currentIndex);
    }
    

    toArrayType(objectArray: StaticArray<Object | null> | null): StaticArray<Object | null> | null {
        if (JThrowable.pending !== null) return null;
        if (objectArray!.length < this.currentIndex) {
            return this.arrayUtil!.copyOfType(this.objectArray, this.currentIndex, JObject.jclassOf(objectArray));
        } if (JThrowable.pending !== null) return null;
        JSystem.arraycopy(this.objectArray, 0, objectArray, 0, this.currentIndex); if (JThrowable.pending !== null) return null;
        if (objectArray!.length > this.currentIndex) {
            JArrays.put(objectArray, this.currentIndex, null); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return objectArray;
    }
    

    clone(): Object | null {
        if (JThrowable.pending !== null) return null;
        let size: i32 = this.size(); if (JThrowable.pending !== null) return null;
        let list: BasicArrayList | null = new BasicArrayListS().jinit_BasicArrayListS_1(size); if (JThrowable.pending !== null) return null;
        let anyType: Object | null = null;
        for (let index: i32 = 0; index < size; index++) {
            anyType = JArrays.get(this.objectArray, index); if (JThrowable.pending !== null) return null;
            list!.add(anyType); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return list;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let COMMA_SEP: string | null = jnp<CommonSeps | null>(CommonSeps.getInstance()).COMMA_SEP; if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < this.currentIndex; index++) {
            stringBuffer!.append(JObject.jtoString(JArrays.get(this.objectArray, index))); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(COMMA_SEP); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

