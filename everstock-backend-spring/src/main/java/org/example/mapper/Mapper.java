package org.example.mapper;

public interface Mapper <D,E>{

    E toEntity (D dto);
}
