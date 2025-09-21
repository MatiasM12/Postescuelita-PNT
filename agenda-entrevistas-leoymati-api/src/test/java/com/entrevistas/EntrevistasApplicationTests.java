package com.entrevistas;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestConstructor;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@ActiveProfiles("test") // Esto le dice a spring que use aplication-test.properties
@Transactional
@TestConstructor(autowireMode = TestConstructor.AutowireMode.ALL)
public class EntrevistasApplicationTests { }
