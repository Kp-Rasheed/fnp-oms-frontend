import React, { useEffect, useState } from "react";
import { Country, State, City } from "country-state-city";
import {
  FormControl,
  FormLabel,

  Box,
  Select,
  Heading,
  Input,
  InputGroup,
  InputRightElement,
  Button,
  Flex,

  InputLeftElement,
} from "@chakra-ui/react";
import { useFormik } from "formik";
import { PhoneIcon, EmailIcon, AddIcon, MinusIcon } from "@chakra-ui/icons";

const initialValues = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  password: "",
  country: "",
  state: "",
  city: "",
  pin: "",
};

const AddVendor = () => {
  const [show, setShow] = useState(false);
  const handleClick = () => setShow(!show);
  const [showc, setShowc] = useState(false);
  const handleClickc = () => setShowc(!showc);

  const [country, setCountry] = useState([]);
  const [state, setState] = useState([]);
  const [city, setCity] = useState([]);

  const [shippingButton, setShippingButton] = useState([0]);

  const { values, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      onSubmit: (values, action) => {
        ////(values);
      },
      onChange: (values) => {
        ////(values);
      },
    });

  function Addshippinginput() {
    const newshippingButton = [...shippingButton, 0];
    for (let i = 0; i < newshippingButton.length - 1; i++) {
      newshippingButton[i] = i + 1;
    }
    ////(newshippingButton);
    setShippingButton(newshippingButton);
  }

  function Removeshippinginput(i) {
    ////(i);
    ////(shippingButton, "ship");
    let newshippingButton = [...shippingButton];
    ////(newshippingButton);
    newshippingButton.splice(i, 1);
    ////(newshippingButton);
    // ////(newshippingButton)
    setShippingButton(newshippingButton);
  }

  //////(Country.getAllCountries());
  //    ////(State.getStatesOfCountry("IN"));
  //    ////(City.getCitiesOfState(values.country,values.state))

  useEffect(() => {
    setCountry(Country.getAllCountries());
    setState(State.getStatesOfCountry(values.country));
    setCity(City.getCitiesOfState(values.country, values.state));
  }, [values.country, values.state]);
  return (
    <>
      <Heading as="h2" size="xl" mb="30px">
        Add New Vendor
      </Heading>
      <form onSubmit={handleSubmit}>
        <Box
          width={{ base: "80%", md: "60%", lg: "35%" }}
          border="1px solid black"
          padding="20px"
          margin="auto"
        >
          <Flex gap={{ base: "5px", md: "1rem", lg: "3rem" }}>
            <FormControl mb="10px">
              <FormLabel> First Name</FormLabel>
              <Input
                type="name"
                placeholder="Enter First Name"
                name="first_name"
                value={values.first_name}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </FormControl>
            <FormControl mb="10px">
              <FormLabel> Last Name</FormLabel>
              <Input
                type="name"
                placeholder="Enter Last Name"
                name="last_name"
                value={values.last_name}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </FormControl>
          </Flex>

          <FormControl mb="10px">
            <FormLabel>Email address</FormLabel>
            <InputGroup>
              <InputLeftElement
                pointerEvents="none"
                children={<EmailIcon color="gray.300" />}
              />
              <Input
                type="email"
                placeholder="Enter Email Address"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </InputGroup>
          </FormControl>

          <FormControl mb="10px">
            <FormLabel>Phone Number</FormLabel>
            <InputGroup>
              <InputLeftElement
                pointerEvents="none"
                children={<PhoneIcon color="gray.300" />}
              />
              <Input
                type="tel"
                placeholder="Enter Pnone Number"
                name="number"
                value={values.number}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </InputGroup>
          </FormControl>

          <FormControl mb="10px">
            <FormLabel>Password</FormLabel>
            <InputGroup size="md">
              <Input
                pr="4.5rem"
                type={show ? "text" : "password"}
                placeholder="Enter password"
                name="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <InputRightElement width="4.5rem">
                <Button h="1.75rem" size="sm" onClick={handleClick}>
                  {show ? "Hide" : "Show"}
                </Button>
              </InputRightElement>
            </InputGroup>
          </FormControl>

          <FormControl mb="16px">
            <FormLabel>Confirm Password</FormLabel>
            <InputGroup size="md">
              <Input
                pr="4.5rem"
                type={showc ? "text" : "password"}
                placeholder="Enter password"
              />
              <InputRightElement width="4.5rem">
                <Button h="1.75rem" size="sm" onClick={handleClickc}>
                  {showc ? "Hide" : "Show"}
                </Button>
              </InputRightElement>
            </InputGroup>
          </FormControl>
          <hr />
          <FormLabel>Permanent Address </FormLabel>
          <FormControl mb="10px">
            <FormLabel>Country/Region</FormLabel>

            <Select
              placeholder="Select option"
              name="country"
              value={values.country}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {country.map((item, i) => (
                <option key={i} value={item.isoCode}>
                  {item.name}
                </option>
              ))}
            </Select>
          </FormControl>

          <Flex gap={{ base: "5px", md: "1rem", lg: "3rem" }}>
            <FormControl mb="10px">
              <FormLabel> State</FormLabel>
              <Select
                placeholder="Select option"
                name="state"
                value={values.state}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                {state.map((item, i) => (
                  <option key={i} value={item.isoCode}>
                    {item.name}
                  </option>
                ))}
              </Select>
            </FormControl>
            <FormControl mb="10px">
              <FormLabel>City</FormLabel>

              <Select
                placeholder="Select option"
                name="city"
                value={values.city}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                {city.map((item, i) => (
                  <option key={i} value={item.isoCode}>
                    {item.name}
                  </option>
                ))}
              </Select>
            </FormControl>
          </Flex>

          <Flex gap={{ base: "5px", md: "1rem", lg: "3rem" }}>
            <FormControl mb="10px">
              <FormLabel> Street/House </FormLabel>
              <Input type="text" placeholder="Enter Street/House" />
            </FormControl>
            <FormControl mb="10px">
              <FormLabel>Pin Code</FormLabel>
              <Input type="number" placeholder="Enter pinCode" />
            </FormControl>
          </Flex>
          <hr />
          <FormLabel>Shipping Address </FormLabel>
          {shippingButton.map((item, i) => (
            <FormControl mb="10px">
              <Flex gap="10px" alignItems="center">
                <Input type="text" placeholder="Enter Shipping Address" />
                {item === 0 ? (
                  <Button
                    borderRadius="50%"
                    colorScheme="blue"
                    size="sm"
                    onClick={Addshippinginput}
                  >
                    <AddIcon />
                  </Button>
                ) : (
                  <Button
                    borderRadius="50%"
                    colorScheme="red"
                    size="sm"
                    onClick={() => Removeshippinginput(i)}
                  >
                    <MinusIcon />
                  </Button>
                )}
              </Flex>
            </FormControl>
          ))}

          <Button width="100%" mt="10px" type="submit" colorScheme="blue">
            Submit
          </Button>
        </Box>
      </form>
    </>
  );
};

export default AddVendor;
